import {mkdtempSync,writeFileSync,mkdirSync,rmSync,readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {afterEach,describe,expect,it} from 'vitest';
import {parse} from 'yaml';
import {branchFor,newerVersion,validatePatchNumstat,validateRawDiff,inspectGraphifyIndex,inspectGraphifyPlan,gitReader} from './graphify-publisher-plan.mjs';
const roots=[];
afterEach(()=>{for(const root of roots.splice(0))rmSync(root,{recursive:true,force:true});});
const a='a'.repeat(40),b='b'.repeat(40);
const diff=(path,old='100644',next=old,status='M')=>Buffer.from(`:${old} ${next} ${a} ${b} ${status}\0${path}\0`);
const fixture=()=>{
  const root=mkdtempSync(join(tmpdir(),'graphify-publisher-plan-'));roots.push(root);
  const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
  git('init','-q');git('config','user.name','Fixture');git('config','user.email','fixture@example.invalid');
  mkdirSync(join(root,'graphify-out'));mkdirSync(join(root,'.github'));mkdirSync(join(root,'.github','workflows'));
  writeFileSync(join(root,'graphify-out','graph.json'),'{"graph":{"graphify_version":"1.0"}}\n');
  writeFileSync(join(root,'graphify-out','map.txt'),'old\n');
  writeFileSync(join(root,'.github','workflows','ci.yml'),'name: ci\n');
  git('add','.');git('commit','-qm','base');const expectedSha=git('rev-parse','HEAD');
  return {root,git,expectedSha,inspect:(latest='1.1',pinned='1.0',expected=expectedSha)=>
    inspectGraphifyPlan({expectedSha:expected,latest,pinned,git:gitReader(root)})};
};
describe('provider-neutral Graphify publisher validation',()=>{
  it('uses numeric versions, existing branch convention and no injection',()=>{
    expect(newerVersion('1.10','1.9')).toBe(true);
    expect(newerVersion('1.0','1.0')).toBe(false);
    expect(newerVersion('1.2','2.0')).toBe(false);
    expect(branchFor('1.2.3')).toBe('chore/graphify-upgrade-1.2.3');
    for(const v of ['1;git push','1/../../main','1.2-rc','', '1'.repeat(65)])expect(()=>branchFor(v)).toThrow();
  });
  it('rejects untrusted patch paths before staging (including the validator itself)',()=>{
    const prefix='1\t1\t';
    expect(validatePatchNumstat(Buffer.from(prefix+'graphify-out/graph.json\0'))).toEqual(['graphify-out/graph.json']);
    for(const bad of ['scripts/graphify-publisher-plan.mjs','.github/workflows/ci.yml','graphify-out/../scripts/x','graphify-out/.gitattributes','graphify-out/new\nfile',''])
      expect(()=>validatePatchNumstat(Buffer.from(prefix+'graphify-out/graph.json\0'+prefix+bad+'\0'))).toThrow();
    expect(()=>validatePatchNumstat(Buffer.from('1\t1\t\0graphify-out/old\0graphify-out/new\0'))).toThrow();
  });
  it('accepts only complete unique same-mode regular tracked graphify paths',()=>{
    expect(validateRawDiff(Buffer.concat([diff('graphify-out/graph.json'),diff('graphify-out/map.txt')]))).toEqual(['graphify-out/graph.json','graphify-out/map.txt']);
    for(const bad of [Buffer.alloc(0),diff('graphify-out/map.txt'),diff('graphify-out/graph.json','100644','100755'),diff('graphify-out/graph.json','120000'),diff('graphify-out/graph.json','100644','100644','A'),diff('.github/workflows/ci.yml'),diff('graphify-out/../evil'),
      Buffer.concat([diff('graphify-out/graph.json'),diff('graphify-out/graph.json')]),Buffer.concat([diff('graphify-out/graph.json'),diff('graphify-out/evil\nfile')]),Buffer.from(diff('graphify-out/graph.json').subarray(0,-1))])
      expect(()=>validateRawDiff(bad)).toThrow();
  });
  it('uses Git real patch path list to refuse a validator-modifying patch before apply',()=>{
    const f=fixture();
    mkdirSync(join(f.root,'scripts'));
    writeFileSync(join(f.root,'scripts','graphify-publisher-plan.mjs'),'trusted\n');
    f.git('add','scripts');f.git('commit','-qm','validator');
    writeFileSync(join(f.root,'graphify-out','graph.json'),'{"graph":{"graphify_version":"1.1"}}\n');
    writeFileSync(join(f.root,'scripts','graphify-publisher-plan.mjs'),'untrusted\n');
    const patch=join(f.root,'fixture.patch');
    writeFileSync(patch,execFileSync('git',['diff','--binary'],{cwd:f.root}));
    const numstat=execFileSync('git',['apply','--numstat','-z',patch],{cwd:f.root});
    expect(()=>validatePatchNumstat(numstat)).toThrow();
    // The patch is never applied by the precheck.
    expect(f.git('diff','--cached','--name-only')).toBe('');
  },15000);
  it('validates a legitimate patch in an isolated index without altering checkout or real index',()=>{
    const f=fixture();const source=f.expectedSha;
    writeFileSync(join(f.root,'graphify-out','graph.json'),'{"graph":{"graphify_version":"1.1"}}\n');
    f.git('add','graphify-out');
    const patch=execFileSync('git',['diff','--cached','--binary'],{cwd:f.root});
    f.git('reset','--hard','HEAD'); // isolated test fixture only
    const dir=mkdtempSync(join(tmpdir(),'graphify-index-'));roots.push(dir);
    const patchFile=join(dir,'update.patch'),index=join(dir,'index');
    writeFileSync(patchFile,patch);const env={...process.env,GIT_INDEX_FILE:index};
    const g=gitReader(f.root,env);g(['read-tree',source]);g(['apply','--cached',patchFile]);
    const p=inspectGraphifyIndex({expectedSha:source,latest:'1.1',pinned:'1.0',git:g});
    expect(p.paths).toEqual(['graphify-out/graph.json']);
    expect(p.tree).not.toBe(f.git('rev-parse','HEAD^{tree}'));
    expect(f.git('status','--porcelain')).toBe('');
    expect(readFileSync(join(f.root,'graphify-out','graph.json'),'utf8')).toContain('"1.0"');
  },15000);
  it.each(['rename','copy'])('rejects actual outside-path %s even when numstat reports only destination, without worktree changes',kind=>{
    const f=fixture();
    mkdirSync(join(f.root,'scripts'));
    const original='protected validator source\n'.repeat(10);
    writeFileSync(join(f.root,'scripts','trusted.mjs'),original);
    f.git('add','scripts');f.git('commit','-qm','protected source');
    const source=f.git('rev-parse','HEAD');
    const dest=join(f.root,'graphify-out','copied.mjs');
    if(kind==='rename')f.git('mv','scripts/trusted.mjs','graphify-out/copied.mjs');
    else writeFileSync(dest,original);
    writeFileSync(join(f.root,'graphify-out','graph.json'),'{"graph":{"graphify_version":"1.1"}}\n');
    f.git('add','graphify-out');
    const patch=execFileSync('git',['diff','--cached','--binary','--find-renames','--find-copies-harder'],{cwd:f.root});
    expect(patch.toString()).toContain(kind+' from scripts/trusted.mjs');
    f.git('reset','--hard','HEAD'); // isolated test fixture only
    const dir=mkdtempSync(join(tmpdir(),'graphify-index-'));roots.push(dir);
    const patchFile=join(dir,'hostile.patch'),index=join(dir,'index');writeFileSync(patchFile,patch);
    const numstat=execFileSync('git',['apply','--numstat','-z',patchFile],{cwd:f.root});
    // Demonstrate the real blind spot: precheck sees only allowed destination.
    expect(validatePatchNumstat(numstat)).toContain('graphify-out/copied.mjs');
    const g=gitReader(f.root,{...process.env,GIT_INDEX_FILE:index});
    g(['read-tree',source]);g(['apply','--cached',patchFile]);
    expect(()=>inspectGraphifyIndex({expectedSha:source,latest:'1.1',pinned:'1.0',git:g})).toThrow();
    expect(f.git('status','--porcelain')).toBe('');
    expect(readFileSync(join(f.root,'scripts','trusted.mjs'),'utf8')).toBe(original);
    expect(readFileSync(join(f.root,'graphify-out','graph.json'),'utf8')).toContain('"1.0"');
  },15000);
  it('binds actual Git index to exact source, new stamp and immutable tree',()=>{
    const f=fixture();
    writeFileSync(join(f.root,'graphify-out','graph.json'),'{"graph":{"graphify_version":"1.1"}}\n');
    writeFileSync(join(f.root,'graphify-out','map.txt'),'new\n');
    f.git('add','graphify-out');
    const p=f.inspect();
    expect(p).toEqual({baseSha:f.expectedSha,tree:f.git('write-tree'),branch:'chore/graphify-upgrade-1.1',paths:['graphify-out/graph.json','graphify-out/map.txt']});
    expect(()=>f.inspect('1.1','0.9')).toThrow();
    expect(()=>f.inspect('1.2')).toThrow();
    expect(()=>f.inspect('1.1','1.0',a)).toThrow();
    writeFileSync(join(f.root,'.github','workflows','ci.yml'),'name: changed\n');
    expect(()=>f.inspect()).toThrow(); // unstaged
    f.git('add','.github/workflows/ci.yml');
    expect(()=>f.inspect()).toThrow(); // staged outside scope
  },15000);
  it('fails closed for new files, duplicate stamps and unrelated untracked files',()=>{
    const f=fixture();
    writeFileSync(join(f.root,'graphify-out','graph.json'),'{"graph":{"graphify_version":"1.0","graphify_version":"1.1"}}\n');
    f.git('add','graphify-out');expect(()=>f.inspect()).toThrow();
    writeFileSync(join(f.root,'graphify-out','graph.json'),'{"graph":{"graphify_version":"1.1"}}\n');
    writeFileSync(join(f.root,'graphify-out','new.txt'),'new');
    f.git('add','graphify-out');expect(()=>f.inspect()).toThrow();
  },15000);
});
describe('exact publisher workflow contract',()=>{
  const load=p=>parse(readFileSync(new URL('../'+p,import.meta.url),'utf8'));
  const workflow=load('.github/workflows/graphify-publish-oidc.yml');
  const caller=load('.github/workflows/graphify-weekly-upgrade.yml');
  it('pins the reviewed caller to immutable publisher source while reusable default remains off',()=>{
    expect(Object.keys(workflow.on)).toEqual(['workflow_call']);
    expect(workflow.on.workflow_call.inputs['app-enabled'].default).toBe(false);
    expect(workflow.on.workflow_call.inputs['app-client-id'].default).toBe('');
    expect(workflow.permissions).toEqual({});
    expect(workflow.jobs.publish.if).toContain("github.repository == 'Mohan-Pednekar-Studio/tens'");
    expect(workflow.jobs.publish.if).toContain("github.repository_id == '342028987'");
    expect(workflow.jobs.publish.if).toContain("github.workflow_ref == 'Mohan-Pednekar-Studio/tens/.github/workflows/graphify-weekly-upgrade.yml@refs/heads/main'");
    expect(workflow.jobs.publish.if).toContain("github.event_name == 'schedule' || github.event_name == 'workflow_dispatch'");
    expect(caller.on.schedule).toEqual([{cron:'47 1 * * 1'}]);
    expect(caller.on).toHaveProperty('workflow_dispatch');
    expect(Object.keys(caller.on)).toEqual(['schedule','workflow_dispatch']);
    expect(caller.permissions).toEqual({contents:'read'});
    const open=caller.jobs['open-pr'], regen=caller.jobs.regenerate;
    expect(open.uses).toBe('Mohan-Pednekar-Studio/tens/.github/workflows/graphify-publish-oidc.yml@04628a8791833342ada749601d23765423b72a3d');
    expect(open.needs).toBe('regenerate');
    expect(open.permissions).toEqual({contents:'read','pull-requests':'read','id-token':'write'});
    expect(open.with).toEqual({'app-enabled':true,'app-client-id':'Iv23liXh3pSJwcHtckv3','base-sha':'${{ github.sha }}',latest:'${{ needs.regenerate.outputs.latest }}',pinned:'${{ needs.regenerate.outputs.pinned }}'});
    expect(open.if).toContain("needs.regenerate.outputs.upgrade == 'true'");
    expect(open.if).toContain(regen.if.trim());
    expect(open).not.toHaveProperty('secrets');
    expect(open).not.toHaveProperty('steps');
    expect(regen.permissions).toEqual({contents:'read','pull-requests':'read'});
    expect(regen.steps.at(-1).with.name).toBe('graphify-patch');
    expect(regen.steps.at(-1).with.path).toBe('${{ runner.temp }}/graphify.patch');
    expect(JSON.stringify(caller)).not.toMatch(/secrets\.|GH_AUTOMATION_PAT|private-key:/);
    expect(JSON.stringify(regen)).not.toMatch(/id-token|create-github-app-token|Iv23liXh3pSJwcHtckv3/);
    expect(caller.jobs.regenerate.steps[0].with['persist-credentials']).toBe(false);
  });
  it('validates/commits and dedupes before exact narrow mint, no PAT or workflow writes',()=>{
    const job=workflow.jobs.publish;
    expect(job.permissions).toEqual({contents:'read','pull-requests':'read','id-token':'write'});
    const steps=job.steps;
    const mintIdx=steps.findIndex(s=>s.id==='publisher');
    const planIdx=steps.findIndex(s=>s.id==='plan');
    expect(planIdx).toBeGreaterThan(0);expect(mintIdx).toBeGreaterThan(planIdx+1);
    expect(steps[1].with['persist-credentials']).toBe(false);
    expect(steps[planIdx].run).toContain('cp scripts/graphify-publisher-plan.mjs "$trusted"');
    expect(steps[planIdx].run.indexOf('node "$trusted" --precheck')).toBeLessThan(steps[planIdx].run.indexOf('apply --cached'));
    expect(steps[planIdx].run).toContain('GIT_INDEX_FILE="$isolated_index" git');
    expect(steps[planIdx].run.indexOf('node "$trusted" --index-only')).toBeGreaterThan(steps[planIdx].run.indexOf('apply --cached'));
    expect(steps[planIdx].run).toContain('commit-tree "$tree" -p "$GRAPHIFY_BASE_SHA"');
    expect(steps[planIdx].run).not.toContain('apply --index');
    expect(steps[planIdx].run).not.toContain('node scripts/graphify-publisher-plan.mjs');
    expect(steps[mintIdx].uses).toBe('actions/create-github-app-token@acaece7d8da19e4b5d04e168913c70a76932682e');
    expect(steps[mintIdx].with).toEqual({'client-id':'${{ inputs.app-client-id }}',owner:'Mohan-Pednekar-Studio',repositories:'tens',
      'permission-contents':'write','permission-pull-requests':'write','skip-token-revoke':false});
    expect(steps[mintIdx+1].run).toContain('gh api --method POST repos/Mohan-Pednekar-Studio/tens/pulls');
    expect(steps[mintIdx+1].run).not.toMatch(/--force|gh pr merge|secrets\.|:refs\/heads\/main/);
    expect(readFileSync(join(process.cwd(),'.github/workflows/graphify-publish-oidc.yml'),'utf8')).not.toMatch(/GH_AUTOMATION_PAT|private-key:|permission-workflows:|permission-actions:|permission-administration:/);
  });
});
