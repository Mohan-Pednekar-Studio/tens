import {mkdtempSync,mkdirSync,writeFileSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {afterEach,describe,expect,it} from 'vitest';
import {parse} from 'yaml';
const load=p=>parse(readFileSync(join(process.cwd(),p),'utf8'));
const workflow=load('.github/workflows/issue-hygiene.yml');
const roots=[];
afterEach(()=>{for(const root of roots.splice(0))rmSync(root,{recursive:true,force:true});});
describe('dormant deterministic issue-hygiene workflow contract',()=>{
  it('has no current caller, only exact reviewed protected main caller and both gates default false',()=>{
    expect(Object.keys(workflow.on)).toEqual(['workflow_call']);
    expect(workflow.on.workflow_call.inputs.enabled.default).toBe(false);
    expect(workflow.on.workflow_call.inputs.apply.default).toBe(false);
    expect(workflow.on.workflow_call.inputs['expected-sha'].required).toBe(true);
    expect(workflow.permissions).toEqual({});
    expect(workflow.concurrency['cancel-in-progress']).toBe(false);
    expect(Object.keys(workflow.jobs)).toEqual(['dry-run','apply']);
    for(const [name,job] of Object.entries(workflow.jobs)){
      if(name==='apply'){expect(job.if).toBe('inputs.enabled && inputs.apply');expect(job.permissions).toEqual({});expect(job.steps[0].run).toContain('exit 1');continue;}
      expect(job.if).toContain('inputs.enabled && !inputs.apply');
      expect(job.if).toContain("github.repository == 'Mohan-Pednekar-Studio/tens'");
      expect(job.if).toContain("github.repository_id == '342028987'");
      expect(job.if).toContain("github.ref == 'refs/heads/main'");
      expect(job.if).toContain("github.workflow_ref == 'Mohan-Pednekar-Studio/tens/.github/workflows/issue-maintenance.yml@refs/heads/main'");
      expect(job.if).toContain("github.event_name == 'schedule' || github.event_name == 'workflow_dispatch'");
      expect(job.if).toContain('inputs.expected-sha == github.sha');
      expect(job.permissions).toEqual({contents:'read',issues:'read'});
    }
    const legacy=readFileSync(join(process.cwd(),'.github/workflows/autonomous-maintenance.yml'),'utf8');
    expect(legacy).not.toContain('issue-hygiene.yml');
    expect(legacy).toContain('scripts/backlog-issue-hygiene.sh');
    expect(legacy).toContain('scripts/sync-release-milestones.sh');
  });
  it('runs only the existing two deterministic scripts, verifies source and delegates epic once',()=>{
    const job=workflow.jobs['dry-run'];
    const [checkout,guard,run]=job.steps;
    expect(job.steps).toHaveLength(3);
    expect(checkout.uses).toBe('actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1');
    expect(checkout.with).toEqual({ref:'${{ github.sha }}','persist-credentials':false});
    expect(guard.run).toContain('test "$(git rev-parse HEAD)" = "$EXPECTED_SHA"');
    expect(guard.run).toContain('git ls-remote https://github.com/Mohan-Pednekar-Studio/tens.git refs/heads/main');
    expect(run.env).toEqual({GH_TOKEN:'${{ github.token }}',GH_REPO:'Mohan-Pednekar-Studio/tens',GH_HOST:'github.com',GH_PROMPT_DISABLED:'1',GH_NO_UPDATE_NOTIFIER:'1'});
    expect(run.run).toContain('node scripts/issue-hygiene-read-guard.mjs');
    expect(run.run).not.toContain('scripts/backlog-issue-hygiene.sh');
    const text=readFileSync(join(process.cwd(),'.github/workflows/issue-hygiene.yml'),'utf8');
    expect(text).not.toMatch(/secrets\.|GH_AUTOMATION_PAT|claude-code-action|id-token:|pull-requests:|actions:|security-events:|administration:|project|secret-scanning|verify-maintainer-checklist/);
  });
});
function fixture(mode){
  const root=mkdtempSync(join(tmpdir(),'issue-hygiene-mock-'));roots.push(root);
  const bin=join(root,'bin'),log=join(root,'gh.log');mkdirSync(bin);
  // This fake gh accepts only the observed issue/milestone reads. Any direct
  // mutation (even a future accidental unwrapped call) is logged and rejected.
  writeFileSync(join(bin,'gh'),`#!/usr/bin/env bash
set -euo pipefail
printf '%s\\n' "$*" >> "$MOCK_GH_LOG"
if [ "$1" = issue ] && [ "$2" = view ]; then
  case "$5" in
    state) echo OPEN ;;
    labels) : ;;
    number) echo "$3" ;;
    milestone) : ;;
    *) echo "REJECT unexpected issue query" >> "$MOCK_GH_LOG"; exit 91 ;;
  esac
  exit 0
fi
if [ "$1" = api ]; then
  path=''
  for arg in "$@"; do
    case "$arg" in
      repos/*) path="$arg" ;;
      -X|--method|-f|-F|--field|--raw-field) echo "REJECT mutation option" >> "$MOCK_GH_LOG"; exit 92 ;;
    esac
  done
  case "$path" in
    repos/*/issues/*/comments) : ;;
    repos/*/milestones\\?state=all)
      if [ "$MOCK_GH_MODE" = existing ] && [[ "$*" != *'v0.'* ]]; then echo 1; fi ;;
    repos/*/milestones/1) echo '0 open' ;;
    *) echo "REJECT unexpected API route $path" >> "$MOCK_GH_LOG"; exit 93 ;;
  esac
  exit 0
fi
echo "REJECT unexpected gh command" >> "$MOCK_GH_LOG"
exit 94
`,{mode:0o755});
  return {log,env:{PATH:bin+':'+process.env.PATH,HOME:root,LANG:'C',GH_TOKEN:'fake-read-only-token',GH_REPO:'Mohan-Pednekar-Studio/tens',MOCK_GH_LOG:log,MOCK_GH_MODE:mode}};
}
describe('actual existing scripts in dry-run with mocked provider',()=>{
  it('backlog delegates epic once and never issues a mutating gh command',()=>{
    const f=fixture('existing');
    const r=spawnSync('bash',['scripts/backlog-issue-hygiene.sh','--dry-run'],{cwd:process.cwd(),env:f.env,encoding:'utf8',timeout:30000});
    expect(r.status).toBe(0);
    expect(r.stdout).toContain('[dry-run] gh issue close 339');
    expect(r.stdout).toContain('[dry-run] gh issue close 410');
    expect((r.stdout.match(/Running scripts\/epic-407-issue-hygiene.sh/g)||[]).length).toBe(1);
    expect(r.stdout).toContain('backlog-issue-hygiene: done.');
    const log=readFileSync(f.log,'utf8');
    expect(log).not.toMatch(/REJECT|issue (comment|close|edit)| -X | --method /m);
  },30000);
  it.each(['existing','missing'])('milestone dry-run (%s) never calls mutating provider endpoints',mode=>{
    const f=fixture(mode);
    const r=spawnSync('bash',['scripts/sync-release-milestones.sh','--dry-run'],{cwd:process.cwd(),env:f.env,encoding:'utf8',timeout:30000});
    expect(r.status).toBe(0);
    expect(r.stdout).toContain('[dry-run] gh issue edit');
    expect(r.stdout).toContain('sync-release-milestones: done.');
    const log=readFileSync(f.log,'utf8');
    expect(log).not.toMatch(/REJECT|issue (comment|close|edit)| -X | --method /m);
  },30000);
});

function guardedFixture(mode) {
  const root=mkdtempSync(join(tmpdir(),'issue-hygiene-guarded-'));roots.push(root);
  const bin=join(root,'bin'),log=join(root,'gh.log');mkdirSync(bin);
  writeFileSync(join(bin,'gh'),`#!/usr/bin/env node
const fs=require('fs'),args=process.argv.slice(2), mode=process.env.MODE;
fs.appendFileSync(process.env.LOG,JSON.stringify(args)+'\\n');
if(args[0]!=='api'||args[1]!=='--method'||args[2]!=='GET') process.exit(91);
const p=args[3], out=x=>console.log(JSON.stringify(x));
if(p==='repos/Mohan-Pednekar-Studio/tens') out({id:342028987,full_name:'Mohan-Pednekar-Studio/tens',private:false});
else if(p==='--include'){
 const n=Number(args[4].split('/').at(-1));
 if(mode==='issue-read-error')process.exit(1);
 if(mode==='missing-issue'&&n===339){console.log('HTTP/2 404 Not Found\\n\\n'+JSON.stringify({message:'Not Found'}));process.exit(1);}
 console.log('HTTP/2 200 OK\\n\\n'+JSON.stringify({number:n,state:'open',labels:mode==='bad-label'&&n===395?null:[],milestone:null}));
} else if(p.endsWith('/milestones?state=all&per_page=100')){
 if(mode==='milestone-read-error')process.exit(1);
 const data=mode==='missing-milestone'?[]:[{number:1,title:'UI revamp'}];
 out([data,mode==='duplicate-milestone'?[{number:2,title:'UI revamp'}]:[]]);
} else if(p.includes('/comments?per_page=100')){
 if(mode==='comment-read-error')process.exit(1);
 out([[],mode==='marker-present'?[{body:'<!-- backlog-hygiene-v1 -->'}]:[]]);
} else if(p.endsWith('/milestones/1')) out({open_issues:0,state:'open'});
else process.exit(92);
`,{mode:0o755});
  return {log,env:{PATH:bin+':'+process.env.PATH,HOME:root,LANG:'C',GH_TOKEN:'fake-read-only-token',MODE:mode,LOG:log}};
}
describe('fail-closed guarded preview',()=>{
  function probe(mode,args){
    const f=guardedFixture(mode);
    const root=f.env.HOME;
    const cache=join(root,'cache');mkdirSync(cache);
    const milestone=join(root,'milestones.json');
    writeFileSync(milestone,JSON.stringify(mode==='duplicate-milestone'?[{number:1,title:'UI revamp'},{number:2,title:'UI revamp'}]:[]));
    const error=join(root,'error');
    const env={...f.env,HYGIENE_REAL_GH:join(root,'bin','gh'),HYGIENE_READ_ERROR:error,HYGIENE_CACHE:cache,HYGIENE_PUBLIC_VERIFIED:'true',HYGIENE_MILESTONES:milestone};
    const r=spawnSync('node',['scripts/issue-hygiene-read-guard.mjs','shim',...args],{env,encoding:'utf8',timeout:15000});
    return {r,error,log:f.log};
  }
  it.each([
    ['issue-read-error',['issue','view','339','--json','state','--jq','.state']],
    ['bad-label',['issue','view','395','--json','labels','--jq','.labels[].name']],
    ['comment-read-error',['api','--paginate','repos/{owner}/{repo}/issues/339/comments','--jq','.[].body']],
    ['duplicate-milestone',['api','repos/{owner}/{repo}/milestones?state=all','--paginate','--jq','.[] | select(.title=="UI revamp") | .number']],
    ['missing-marker',['issue','edit','339','--add-label','blocked']],
  ])('rejects %s and records sticky failure', (mode,args)=>{
    const {r,error}=probe(mode,args);
    expect(r.status).toBe(86);
    expect(readFileSync(error,'utf8')).toBeTruthy();
    expect(r.stdout).toBe('');
  });
  it('distinguishes proven public 404 from read failure',()=>{
    const {r,error}=probe('missing-issue',['issue','view','339','--json','state','--jq','.state']);
    expect(r.status).toBe(1);expect(r.stdout).toBe('');
    expect(()=>readFileSync(error)).toThrow();
  });
  it.each(['marker-present','missing-marker'])('checks exact marker across complete pages: %s',mode=>{
    const {r}=probe(mode,['api','--paginate','repos/{owner}/{repo}/issues/339/comments','--jq','.[].body']);
    expect(r.status,r.stderr).toBe(0);
    expect(r.stdout.trim()).toBe(mode==='marker-present'?'<!-- backlog-hygiene-v1 -->':'');
  });
  it('distinguishes proven empty labels from failed reads',()=>{
    const {r}=probe('missing-marker',['issue','view','395','--json','labels','--jq','.labels[].name']);
    expect(r.status).toBe(0);expect(r.stdout).toBe('');
  });
  it('rejects failed milestone inventory before any script',()=>{
    const f=guardedFixture('milestone-read-error');
    const r=spawnSync('node',['scripts/issue-hygiene-read-guard.mjs'],{cwd:process.cwd(),env:f.env,encoding:'utf8',timeout:15000});
    expect(r.status).toBe(86);expect(r.stdout).toBe('');
    const entries=readFileSync(f.log,'utf8').trim().split('\n').map(JSON.parse);
    expect(entries).toHaveLength(2);
    expect(entries[1].slice(-2)).toEqual(['--paginate','--slurp']);
  });
  it('runs both actual deterministic rule scripts behind GET-only guard with paginated inventory',()=>{
    const f=guardedFixture('missing-marker');
    const r=spawnSync('node',['scripts/issue-hygiene-read-guard.mjs'],{cwd:process.cwd(),env:f.env,encoding:'utf8',timeout:180000});
    expect(r.status,r.stderr).toBe(0);
    expect(r.stdout).toContain('[dry-run] gh issue comment 339');
    expect(r.stdout).toContain('sync-release-milestones: done.');
    const entries=readFileSync(f.log,'utf8').trim().split('\n').map(JSON.parse);
    expect(entries.every(x=>x.slice(0,3).join(' ')==='api --method GET')).toBe(true);
    expect(entries.filter(x=>x[3].endsWith('/milestones?state=all&per_page=100'))).toHaveLength(1);
  },180000);
});
