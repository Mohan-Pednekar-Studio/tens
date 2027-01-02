import {mkdtempSync,writeFileSync,rmSync,readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {expect,it} from 'vitest';
function lookup(mode){
  const root=mkdtempSync(join(tmpdir(),'hygiene-read-test-'));
  const log=join(root,'log');
  writeFileSync(join(root,'gh'),`#!/bin/bash
printf '%s\\n' "$*" >> "$LOG"
case "$*" in
  'issue view 339 --json state --jq .state')
    if [ "$MODE" = open ]; then echo OPEN; exit 0; fi
    echo 'GraphQL issue lookup failed' >&2; exit 1;;
  'api --method GET repos/Mohan-Pednekar-Studio/tens')
    if [ "$MODE" = identity ]; then echo '{"id":99,"full_name":"wrong","private":true}'; else echo '{"id":342028987,"full_name":"Mohan-Pednekar-Studio/tens","private":false}'; fi; exit 0;;
  'api --method GET --include repos/Mohan-Pednekar-Studio/tens/issues/339')
    case "$MODE" in
      missing) printf 'HTTP/2 404 Not Found\\n\\n{"message":"Not Found"}'; exit 1;;
      forbidden) printf 'HTTP/2 403 Forbidden\\n\\n{"message":"Forbidden"}'; exit 1;;
      bad404) printf 'HTTP/2 404 Not Found\\n\\n{"message":"Scope failure"}'; exit 1;;
      *) exit 7;;
    esac;;
  *) echo 'unexpected'; exit 93;;
esac`,{mode:0o755});
  try {const r=spawnSync('bash',['-e','-c','. scripts/hygiene-issue-read.sh; issue_state 339'],{cwd:process.cwd(),encoding:'utf8',env:{...process.env,PATH:root+':'+process.env.PATH,MODE:mode,LOG:log}});return {r,calls:readFileSync(log,'utf8')};}
  finally{rmSync(root,{recursive:true,force:true});}
}
it('accepts a successful GraphQL state without extra reads',()=>{const {r,calls}=lookup('open');expect(r.status).toBe(0);expect(r.stdout.trim()).toBe('OPEN');expect(calls.trim().split('\n')).toHaveLength(1);});
it('classifies only an observed verified public 404 as missing',()=>{const {r,calls}=lookup('missing');expect(r.status).toBe(0);expect(r.stdout.trim()).toBe('MISSING');expect(calls).toContain('api --method GET --include');});
it.each(['forbidden','bad404','identity','transport'])('fails closed on %s rather than treating it as missing',mode=>{const {r}=lookup(mode);expect(r.status).toBe(2);expect(r.stdout).not.toContain('MISSING');expect(r.stderr).toMatch(/refusing writes|could not be verified/);});
