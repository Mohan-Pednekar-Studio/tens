import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { clearGameState } from 'game/storage'
import {
  ACHIEVEMENT_NOTIFICATION_STORAGE_KEY,
  DEFAULT_ACHIEVEMENT_GESTURES,
  DEFAULT_ACHIEVEMENT_NOTIFICATION_SECONDS,
  MAX_ACHIEVEMENT_NOTIFICATION_SECONDS,
  MIN_ACHIEVEMENT_NOTIFICATION_SECONDS,
  loadAchievementGestures,
  loadAchievementNotificationSeconds,
  saveAchievementGesture,
  saveAchievementNotificationSeconds,
} from './preference'

const KEY = ACHIEVEMENT_NOTIFICATION_STORAGE_KEY
const DEFAULT = DEFAULT_ACHIEVEMENT_NOTIFICATION_SECONDS
const MIN = MIN_ACHIEVEMENT_NOTIFICATION_SECONDS
const MAX = MAX_ACHIEVEMENT_NOTIFICATION_SECONDS
const GESTURE_KEYS = {
  swipeDismiss: 'tens_achievement_swipe_dismiss',
  tapExpand: 'tens_achievement_tap_expand',
}

describe('achievement notification preferences', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => vi.restoreAllMocks())

  describe('loadAchievementNotificationSeconds', () => {
    test('defaults when unset', () => {
      expect(loadAchievementNotificationSeconds()).toBe(DEFAULT)
    })

    test.each([MIN, DEFAULT, MAX])('returns the stored valid value %s', value => {
      localStorage.setItem(KEY, String(value))
      expect(loadAchievementNotificationSeconds()).toBe(value)
    })

    test.each([
      ['below min', String(MIN - 1)],
      ['above max', String(MAX + 1)],
      ['non-integer', '5.5'],
      ['non-numeric', 'abc'],
      ['empty', ''],
    ])('falls back to the default for %s', (_label, raw) => {
      localStorage.setItem(KEY, raw)
      expect(loadAchievementNotificationSeconds()).toBe(DEFAULT)
    })

    test('falls back to the default when storage throws', () => {
      vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('denied') })
      expect(loadAchievementNotificationSeconds()).toBe(DEFAULT)
    })
  })

  describe('saveAchievementNotificationSeconds', () => {
    test.each([MIN - 1, MAX + 1, 5.5, NaN, 'abc', null, undefined])('rejects %s and writes nothing', value => {
      expect(saveAchievementNotificationSeconds(value)).toBe(false)
      expect(localStorage.getItem(KEY)).toBeNull()
    })

    test.each([MIN, DEFAULT, MAX])('accepts %s and round-trips', value => {
      expect(saveAchievementNotificationSeconds(value)).toBe(true)
      expect(loadAchievementNotificationSeconds()).toBe(value)
    })

    test('still returns true without throwing when storage throws', () => {
      vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('quota') })
      expect(saveAchievementNotificationSeconds(7)).toBe(true)
    })
  })

  describe('gestures', () => {
    test('both default to enabled', () => {
      expect(loadAchievementGestures()).toEqual({ swipeDismiss: true, tapExpand: true })
    })

    test.each(Object.keys(GESTURE_KEYS))('only the literal "off" disables %s', gesture => {
      localStorage.setItem(GESTURE_KEYS[gesture], 'false')
      expect(loadAchievementGestures()[gesture]).toBe(true)
      localStorage.setItem(GESTURE_KEYS[gesture], 'off')
      expect(loadAchievementGestures()[gesture]).toBe(false)
    })

    test.each(Object.keys(GESTURE_KEYS))('saveAchievementGesture round-trips %s', gesture => {
      const other = Object.keys(GESTURE_KEYS).find(key => key !== gesture)
      saveAchievementGesture(gesture, false)
      expect(loadAchievementGestures()[gesture]).toBe(false)
      expect(loadAchievementGestures()[other]).toBe(true)
      saveAchievementGesture(gesture, true)
      expect(loadAchievementGestures()[gesture]).toBe(true)
    })

    test('load returns the defaults when storage throws', () => {
      vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('denied') })
      expect(loadAchievementGestures()).toEqual(DEFAULT_ACHIEVEMENT_GESTURES)
    })

    test('save does not throw when storage throws', () => {
      vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('quota') })
      expect(() => saveAchievementGesture('swipeDismiss', false)).not.toThrow()
    })
  })

  test('clearGameState leaves the device-local preferences in place', () => {
    saveAchievementNotificationSeconds(4)
    saveAchievementGesture('tapExpand', false)
    clearGameState()
    expect(loadAchievementNotificationSeconds()).toBe(4)
    expect(loadAchievementGestures().tapExpand).toBe(false)
  })
})
