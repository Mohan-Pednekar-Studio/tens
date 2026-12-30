import { describe, expect, it, test } from 'vitest'
import fc from 'fast-check'
import { MINUTE_ATTEMPT_INTERVAL_MS as HOUR, MINUTE_ATTEMPT_LIMIT as LIMIT } from 'services/minuteMatch/attempts'
import { OnlineSaveError } from './onlineSaveProtocol'
import {
  ONLINE_NATIVE_FREE_SLOT, onlineNativeSlotRows, validOnlineSlotName, validOnlineMatchId,
  validOnlineRequestId, initialOnlineAccount, parseOnlineAccount, settleOnlineAccount,
  onlineAccountStatus, renameOnlineAccountSlot, spendOnlineMinuteAttempt, spendOnlineFreePractice,
} from './onlineAccountModel'

const match = n => `match-v1-${n.toString(16).padStart(32, '0')}`
const request = n => `00000000-0000-4000-8000-${n.toString(16).padStart(12, '0')}`
const receipt = (m, r = m) => ({ matchId: match(m), requestId: request(r) })
const readyBank = (bank = {}) => {
  const s = initialOnlineAccount()
  return { ...s, bank: { ...s.bank, accruedAtMs: 1000, ...bank } }
}
const rejects = (run, code) => {
  let error
  try { run() } catch (e) { error = e }
  expect(error).toBeInstanceOf(OnlineSaveError)
  expect(error?.code).toBe(code)
}

describe('online account identifiers and presentation', () => {
  test.each([
    ['My run', true], ['अंक', true], ['😀'.repeat(32), true], ['😀'.repeat(33), false],
    ['a'.repeat(128), true], ['a'.repeat(129), false], ['', false], [' ', false],
    [' left', false], ['right ', false], ['a\u0000b', false], ['a\u007fb', false],
    ['a\nb', false], [null, false], [42, false], [{}, false],
  ])('validates slot names %#', (name, valid) => expect(validOnlineSlotName(name)).toBe(valid))

  test.each([
    [match(1), true], ['match-v12-' + 'a'.repeat(32), true],
    ['match-v0-' + 'a'.repeat(32), false], ['match-v01-' + 'a'.repeat(32), false],
    [match(1) + '\n', false], ['match-v1-' + 'A'.repeat(32), false], ['match-v1-abc', false],
    [null, false], [1, false],
  ])('validates match IDs %#', (id, valid) => expect(validOnlineMatchId(id)).toBe(valid))

  test.each([
    [request(1), true], [request(1) + '\n', false], [request(1).replace('4000', 'Z000'), false],
    [request(1).slice(1), false], [request(1).replaceAll('-', ''), false], [null, false], [1, false],
  ])('validates request IDs %#', (id, valid) => expect(validOnlineRequestId(id)).toBe(valid))

  it('only the native free slot is unlocked regardless of saved names', () => {
    expect(ONLINE_NATIVE_FREE_SLOT).toBe('0')
    expect(onlineNativeSlotRows()).toEqual([
      { id: '0', name: 'Game 1', unlocked: true },
      { id: '1', name: 'Game 2', unlocked: false },
      { id: '2', name: 'Game 3', unlocked: false },
    ])
    expect(onlineNativeSlotRows({ 0: 'First', 1: 'Second', 2: 'Third' })).toEqual([
      { id: '0', name: 'First', unlocked: true },
      { id: '1', name: 'Second', unlocked: false },
      { id: '2', name: 'Third', unlocked: false },
    ])
  })

  it('imports sanitized labels only, never prior attempt credit', () => {
    const account = initialOnlineAccount([
      { id: '0', name: ' Main ', bank: { balance: LIMIT } },
      { id: '1', name: 'x\u0000y' }, { id: '2', name: '😀'.repeat(33) },
    ])
    expect(account).toEqual({
      format: 1, names: { 0: 'Main', 1: 'Game 2', 2: 'Game 3' },
      bank: { balance: 1, accruedAtMs: null, spent: [], practiceUseId: null },
    })
  })
})

describe('online account exact schema', () => {
  it('parses a valid object and serialized wire shape', () => {
    const state = readyBank({ spent: [receipt(1)] })
    expect(parseOnlineAccount(state)).toBe(state)
    expect(parseOnlineAccount(JSON.stringify(state))).toEqual(state)
  })

  test.each([
    ['malformed JSON', () => '{broken'], ['null', () => null], ['array', () => []],
    ['extra root', s => ({ ...s, extra: true })], ['missing root', s => ({ names: s.names, bank: s.bank })],
    ['wrong format', s => ({ ...s, format: 2 })], ['extra names', s => ({ ...s, names: { ...s.names, 3: 'Game 4' } })],
    ['missing name', s => ({ ...s, names: { 0: 'Game 1', 1: 'Game 2' } })],
    ['invalid name', s => ({ ...s, names: { ...s.names, 0: ' invalid' } })],
    ['extra bank', s => ({ ...s, bank: { ...s.bank, extra: 1 } })],
    ['missing bank', s => ({ ...s, bank: { balance: 1, accruedAtMs: 1, spent: [] } })],
    ['over cap', s => ({ ...s, bank: { ...s.bank, balance: LIMIT + 1 } })],
    ['fractional balance', s => ({ ...s, bank: { ...s.bank, balance: 1.5 } })],
    ['negative balance', s => ({ ...s, bank: { ...s.bank, balance: -1 } })],
    ['zero time', s => ({ ...s, bank: { ...s.bank, accruedAtMs: 0 } })],
    ['unsafe time', s => ({ ...s, bank: { ...s.bank, accruedAtMs: Number.MAX_SAFE_INTEGER + 1 } })],
    ['duplicate match', s => ({ ...s, bank: { ...s.bank, spent: [receipt(1), receipt(1, 2)] } })],
    ['duplicate receipt', s => ({ ...s, bank: { ...s.bank, spent: [receipt(1), receipt(2, 1)] } })],
    ['bad entry key', s => ({ ...s, bank: { ...s.bank, spent: [{ ...receipt(1), extra: true }] } })],
    ['bad match', s => ({ ...s, bank: { ...s.bank, spent: [{ ...receipt(1), matchId: 'wrong' }] } })],
    ['bad practice token', s => ({ ...s, bank: { ...s.bank, practiceUseId: 'wrong' } })],
    ['too many receipts', s => ({ ...s, bank: { ...s.bank, spent: Array(80001).fill(receipt(1)) } })],
  ])('rejects %s', (_name, mutate) => {
    rejects(() => parseOnlineAccount(mutate(readyBank())), 'invalid_online_account')
  })

  it('retains all 80000 unique receipts and fails closed on new admission, but exact retries recover', () => {
    const spent = Array.from({ length: 80000 }, (_, n) => receipt(n + 1))
    const state = readyBank({ balance: 1, spent })
    expect(parseOnlineAccount(state)).toBe(state)
    const refused = spendOnlineMinuteAttempt(state, match(80001), request(80001), 1000)
    expect(refused.accepted).toBe(false)
    expect(refused.state).toBe(state)
    const retry = spendOnlineMinuteAttempt(state, match(80000), request(80000), 1000)
    expect(retry.accepted).toBe(true)
    expect(retry.state).toBe(state)
    expect(state.bank.spent).toHaveLength(80000)
    expect(state.bank.balance).toBe(1)
  })
})

describe('server-observed attempt settlement', () => {
  it('starts from observed interval and retains partial remainder', () => {
    const initial = initialOnlineAccount()
    const a = settleOnlineAccount(initial, 1000, 1000 + 2 * HOUR + 7)
    expect(a.bank).toEqual({ ...initial.bank, balance: 3, accruedAtMs: 1000 + 2 * HOUR })
    const b = settleOnlineAccount(a, 1000 + 2 * HOUR + 7, 1000 + 3 * HOUR)
    expect(b.bank.balance).toBe(4)
    expect(b.bank.accruedAtMs).toBe(1000 + 3 * HOUR)
  })

  it('caps credits and reanchors on reaching cap; staying full does not secretly accrue credit', () => {
    const start = readyBank({ balance: LIMIT - 1 })
    const observed = 1000 + 2 * HOUR + 7
    const full = settleOnlineAccount(start, 1000, observed)
    expect(full.bank.balance).toBe(LIMIT)
    expect(full.bank.accruedAtMs).toBe(observed)
    const stillFull = settleOnlineAccount(full, observed, observed + 4 * HOUR)
    expect(stillFull.bank.accruedAtMs).toBe(observed)
    expect(stillFull.bank.balance).toBe(LIMIT)
  })

  test.each([[0, 0], [1000, 999], [-1, 1000], [1.5, 1000], [1, Number.MAX_SAFE_INTEGER + 1], [1, 999]])(
    'rejects invalid server time %#', (from, observed) => {
      rejects(() => settleOnlineAccount(readyBank(), from, observed), 'invalid_server_time')
    },
  )

  it('reports acknowledged balance, server time, next refill and practice state', () => {
    const state = readyBank({ balance: 2, practiceUseId: request(1) })
    expect(onlineAccountStatus(state, 1001)).toEqual({
      names: state.names,
      minute: { balance: 2, nextAt: 1000 + HOUR, observedAt: 1001, practiceUsed: true },
    })
    expect(onlineAccountStatus(readyBank({ balance: LIMIT }), 1001).minute).toEqual({
      balance: LIMIT, nextAt: null, observedAt: 1001, practiceUsed: false,
    })
  })

  it('never decreases or exceeds cap (generated balances, real timestamps, partial intervals)', () => {
    fc.assert(fc.property(
      fc.integer({ min: 0, max: LIMIT }), fc.integer({ min: 1, max: 1_000_000 }),
      fc.integer({ min: 0, max: 50 * HOUR }),
      (balance, from, delta) => {
        const state = readyBank({ balance, accruedAtMs: from })
        const observed = from + delta
        const next = settleOnlineAccount(state, from, observed)
        expect(next.bank.balance).toBe(Math.min(LIMIT, balance + Math.floor(delta / HOUR)))
        expect(next.bank.balance).toBeGreaterThanOrEqual(balance)
        expect(next.bank.balance).toBeLessThanOrEqual(LIMIT)
        expect(next.bank.accruedAtMs).toBeLessThanOrEqual(observed)
        expect(next.bank.spent).toEqual(state.bank.spent)
        expect(state.bank.balance).toBe(balance)
      },
    ), { seed: 21834, numRuns: 200 })
  })
})

describe('one-use competitive and free-practice admissions', () => {
  it('debits exactly once, recovers the same receipt and refuses reused match/request IDs', () => {
    const state = readyBank({ balance: 2 })
    const once = spendOnlineMinuteAttempt(state, match(1), request(1), 1001)
    expect(once.accepted).toBe(true)
    expect(once.state.bank.balance).toBe(1)
    expect(once.state.bank.spent).toEqual([receipt(1)])
    expect(state.bank.balance).toBe(2)
    expect(spendOnlineMinuteAttempt(once.state, match(1), request(1), 1001)).toEqual({ state: once.state, accepted: true })
    expect(spendOnlineMinuteAttempt(once.state, match(1), request(2), 1001)).toEqual({ state: once.state, accepted: false })
    expect(spendOnlineMinuteAttempt(once.state, match(2), request(1), 1001)).toEqual({ state: once.state, accepted: false })
  })

  test.each([{ balance: 0 }, { accruedAtMs: null }, { accruedAtMs: 1002 }])(
    'refuses admission without settled available credit %#', bank => {
      const state = readyBank(bank)
      expect(spendOnlineMinuteAttempt(state, match(1), request(1), 1001)).toEqual({ state, accepted: false })
    },
  )

  it('starts the full-bank refill clock only when an attempt is actually spent', () => {
    const state = readyBank({ balance: LIMIT })
    const result = spendOnlineMinuteAttempt(state, match(1), request(1), 1000 + 3 * HOUR)
    expect(result.state.bank.accruedAtMs).toBe(1000 + 3 * HOUR)
    expect(result.state.bank.balance).toBe(LIMIT - 1)
    expect(settleOnlineAccount(result.state, 1000 + 3 * HOUR, 1000 + 3 * HOUR + 1).bank.balance).toBe(LIMIT - 1)
  })

  test.each([['bad', request(1), 1000], [match(1), 'bad', 1000], [match(1), request(1), -1]])(
    'rejects malformed admission %#', (m, r, t) => rejects(() => spendOnlineMinuteAttempt(readyBank(), m, r, t), 'invalid_minute_attempt'),
  )

  it('free practice has a durable independent one-use token and no paid-bank change', () => {
    const state = readyBank({ balance: 2 })
    const first = spendOnlineFreePractice(state, request(1))
    expect(first.accepted).toBe(true)
    expect(first.state.bank).toEqual({ ...state.bank, practiceUseId: request(1) })
    expect(spendOnlineFreePractice(first.state, request(1))).toEqual({ state: first.state, accepted: true })
    expect(spendOnlineFreePractice(first.state, request(2))).toEqual({ state: first.state, accepted: false })
    rejects(() => spendOnlineFreePractice(state, 'bad'), 'invalid_minute_attempt')
  })

  it('only renames the free slot; invalid names and locked slots fail closed', () => {
    const state = readyBank()
    expect(renameOnlineAccountSlot(state, '0', 'New name')).toEqual({ ...state, names: { ...state.names, 0: 'New name' } })
    expect(state.names[0]).toBe('Game 1')
    for (const slot of ['1', '2', '3']) rejects(() => renameOnlineAccountSlot(state, slot, 'New'), 'online_slot_locked')
    rejects(() => renameOnlineAccountSlot(state, '0', ' bad '), 'invalid_slot_name')
  })
})
