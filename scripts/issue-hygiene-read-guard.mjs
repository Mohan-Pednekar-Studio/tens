// Read-only guard for the dormant hygiene companion. Legacy scripts
// also fail closed on ambiguous reads. Run their dry-runs behind a deliberately narrow fake gh
// interface, forwarding only reads to the real provider. Any ambiguity is
// sticky, including errors swallowed by the legacy scripts.
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const repo = 'Mohan-Pednekar-Studio/tens';
const route = 'repos/' + repo;
const marker = process.env.HYGIENE_READ_ERROR;
function fail(message) {
  if (marker && !existsSync(marker)) writeFileSync(marker, message+'\n', {flag:'a'});
  console.error('Issue hygiene read guard: ' + message);
  process.exit(86);
}
function get(path, paginate = false) {
  const args = ['api', '--method', 'GET', path, ...(paginate ? ['--paginate', '--slurp'] : [])];
  const r = spawnSync(process.env.HYGIENE_REAL_GH, args, {encoding:'utf8', maxBuffer:8*1024*1024, timeout:30000});
  if (r.status !== 0) fail('provider read failed');
  try {
    const value = JSON.parse(r.stdout);
    if (paginate && (!Array.isArray(value) || value.some(page=>!Array.isArray(page)))) fail('invalid pagination response');
    return paginate ? value.flat() : value;
  } catch { fail('invalid JSON response'); }
}
function issue(n) {
  const cache=join(process.env.HYGIENE_CACHE,'issue-'+n+'.json');
  if(existsSync(cache)) return JSON.parse(readFileSync(cache,'utf8'));
  const r=spawnSync(process.env.HYGIENE_REAL_GH,['api','--method','GET','--include',route+'/issues/'+n],{encoding:'utf8',maxBuffer:1024*1024,timeout:30000});
  const sep=r.stdout?.match(/\r?\n\r?\n/);
  if(!sep) fail('missing issue HTTP status/response');
  const status=r.stdout.slice(0,sep.index).split(/\r?\n/)[0].match(/^HTTP\/[0-9.]+ ([0-9]{3})(?: |$)/)?.[1];
  let item;
  try {item=JSON.parse(r.stdout.slice(sep.index+sep[0].length));} catch {fail('invalid issue response');}
  // Only a verified exact public repository's explicit HTTP 404 is absence.
  // Transport, authorization, malformed responses and all other status codes
  // are errors, never empty labels/comments/issue metadata.
  if(status==='404' && r.status===1 && item?.message==='Not Found' && process.env.HYGIENE_PUBLIC_VERIFIED==='true') {writeFileSync(cache,'null');return null;}
  if(status!=='200'||r.status!==0||item?.number!==Number(n)) fail('issue read failed or identity mismatch');
  if(item.pull_request) fail('expected an issue not a pull request');
  if(!['open','closed'].includes(item.state) || !Array.isArray(item.labels) ||
    item.labels.some(x=>typeof x?.name!=='string') ||
    (item.milestone!==null && typeof item.milestone?.title!=='string')) fail('invalid issue metadata');
  const minimal={number:item.number,state:item.state,labels:item.labels.map(x=>({name:x.name})),milestone:item.milestone===null?null:{title:item.milestone.title}};
  writeFileSync(cache,JSON.stringify(minimal));
  return minimal;
}
function shim(args) {
  if (existsSync(marker)) fail('earlier read failed');
  if (args[0]==='issue' && args[1]==='view' && /^\d+$/.test(args[2]) && args[3]==='--json') {
    const field=args[4], queries={state:'.state', labels:'.labels[].name', number:null, milestone:'.milestone.title // ""'};
    if(!Object.hasOwn(queries,field) || (queries[field]===null ? args.length!==5 : args.length!==7 || args[5]!=='--jq' || args[6]!==queries[field])) fail('unexpected issue query');
    const item=issue(args[2]);
    if(!item) process.exit(1); // verified public repository explicitly returned not found
    if(field==='state') console.log(item.state.toUpperCase());
    if(field==='labels') item.labels.forEach(x=>console.log(x.name));
    if(field==='number') console.log(JSON.stringify({number:item.number}));
    if(field==='milestone') console.log(item.milestone?.title ?? '');
    return;
  }
  if(args[0]==='api') {
    const normalized=args.map(x=>x.replace('repos/{owner}/{repo}',route));
    if(normalized.length===4 && normalized[1]==='--method' && normalized[2]==='GET' && normalized[3]===route) {
      if(process.env.HYGIENE_PUBLIC_VERIFIED!=='true') fail('repository identity not verified');
      console.log(JSON.stringify({id:342028987,full_name:repo,private:false})); return;
    }
    if(normalized.length===5 && normalized[1]==='--method' && normalized[2]==='GET' && normalized[3]==='--include' && new RegExp('^'+route+'/issues/[0-9]+$').test(normalized[4])) {
      const item=issue(normalized[4].split('/').at(-1));
      if(!item) { console.log('HTTP/2 404 Not Found\n\n'+JSON.stringify({message:'Not Found'})); process.exit(1); }
      console.log('HTTP/2 200 OK\n\n'+JSON.stringify(item)); return;
    }

    const comment = normalized.find(x=>new RegExp('^'+route+'/issues/([0-9]+)/comments$').test(x));
    if(comment && normalized.length===5 && normalized.includes('--paginate') && normalized.includes('--jq') && normalized.includes('.[].body')) {
      const n=comment.split('/').at(-2);
      if(!issue(n)) process.exit(1);
      const list=get(comment+'?per_page=100',true);
      if(list.some(x=>typeof x?.body!=='string')) fail('invalid comment body');
      for(const m of ['<!-- backlog-hygiene-v1 -->','<!-- epic-407-hygiene-v1 -->']) if(list.some(x=>x.body.includes(m))) console.log(m);
      return;
    }
    if(normalized[1]===route+'/milestones?state=all' && normalized[2]==='--paginate' && normalized[3]==='--jq' && normalized.length===5) {
      const match=normalized[4].match(/^\.\[\] \| select\(\.title=="([^"]+)"\) \| \.number$/);
      if(!match) fail('unexpected milestone query');
      const list=JSON.parse(readFileSync(process.env.HYGIENE_MILESTONES,'utf8'));
      if(list.some(x=>typeof x?.title!=='string'||!Number.isSafeInteger(x.number)||x.number<1)) fail('invalid milestone metadata');
      const matches=list.filter(x=>x.title===match[1]);
      if(matches.length>1) fail('ambiguous milestone across pages');
      if(matches.length===1) console.log(matches[0].number);
      return;
    }
    if(/^repos\/Mohan-Pednekar-Studio\/tens\/milestones\/[0-9]+$/.test(normalized[1]) && normalized.length===4 && normalized[2]==='--jq' && normalized[3]==='"\\(.open_issues) \\(.state)"') {
      const item=get(normalized[1]);
      if(!Number.isSafeInteger(item?.open_issues)||item.open_issues<0||!['open','closed'].includes(item.state)) fail('invalid milestone status');
      console.log(item.open_issues+' '+item.state);
      return;
    }
  }
  fail('unexpected or mutating provider command');
}
if(process.argv[2]==='shim') shim(process.argv.slice(3));
else {
  if(process.argv.length!==2) fail('only read-only preview is supported');
  const lookup=spawnSync('which',['gh'],{encoding:'utf8'});
  if(lookup.status!==0 || !lookup.stdout.trim().startsWith('/')) fail('gh unavailable');
  const dir=mkdtempSync(join(tmpdir(),'tens-hygiene-'));
  process.once('exit',()=>rmSync(dir,{recursive:true,force:true}));
  try {
    const shimPath=join(dir,'gh'), error=join(dir,'error');
    process.env.HYGIENE_REAL_GH=lookup.stdout.trim();
    const identity=get(route);
    if(identity?.id!==342028987||identity.full_name!==repo||identity.private!==false) fail('exact public repository identity not verified');
    const milestones=get(route+'/milestones?state=all&per_page=100',true);
    if(milestones.some(x=>typeof x?.title!=='string'||!Number.isSafeInteger(x.number)||x.number<1)||new Set(milestones.map(x=>x.number)).size!==milestones.length||new Set(milestones.map(x=>x.title)).size!==milestones.length) fail('invalid or ambiguous milestone inventory');
    const milestonePath=join(dir,'milestones.json');
    writeFileSync(milestonePath,JSON.stringify(milestones));
    const self=fileURLToPath(import.meta.url);
    // Use an executable shell shim with explicit arguments and no eval.
    writeFileSync(shimPath,'#!/usr/bin/env bash\nexec node "$HYGIENE_GUARD_SOURCE" shim "$@"\n',{mode:0o755});
    const env={...process.env,PATH:dir+':'+process.env.PATH,HYGIENE_REAL_GH:lookup.stdout.trim(),HYGIENE_GUARD_SOURCE:self,HYGIENE_READ_ERROR:error,HYGIENE_PUBLIC_VERIFIED:'true',HYGIENE_CACHE:dir,HYGIENE_MILESTONES:milestonePath};
    const outputs=[];
    for(const script of ['scripts/backlog-issue-hygiene.sh','scripts/sync-release-milestones.sh']) {
      const r=spawnSync('bash',[script,'--dry-run'],{env,encoding:'utf8',maxBuffer:8*1024*1024,timeout:180000});
      // Don't expose misleading dry-run output when any read failed.
      if(r.status!==0||existsSync(error)) {if(existsSync(error)) console.error(readFileSync(error,'utf8'));fail('preview blocked by failed or ambiguous read');}
      outputs.push(r.stdout);
    }
    for(const output of outputs) process.stdout.write(output);
  } finally {rmSync(dir,{recursive:true,force:true});}
}
