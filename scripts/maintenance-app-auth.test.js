import {readFileSync} from 'node:fs';
import {parse} from 'yaml';
import {describe,expect,it} from 'vitest';
const files=['autonomous-maintenance','automation-self-heal','main-ci-heal','devin-autonomous-maintenance','revert-deploy'];
const load=name=>parse(readFileSync(`.github/workflows/${name}.yml`,'utf8'));
const expected={
  'autonomous-maintenance/maintenance':{'contents':'write','pull-requests':'write','issues':'write','workflows':'write','actions':'read'},
  'automation-self-heal/self-heal':{'contents':'write','pull-requests':'write','issues':'write','workflows':'write','actions':'read'},
  'main-ci-heal/rerun-check':{'actions':'write'},
  'main-ci-heal/diagnose-fix':{'contents':'write','pull-requests':'write','actions':'read'},
  'devin-autonomous-maintenance/maintenance':{'contents':'write','pull-requests':'write','issues':'write','workflows':'write','actions':'read'},
  'revert-deploy/open-revert-pr':{'contents':'write','pull-requests':'write','workflows':'write'}
};
describe('TENS maintenance uses a purpose-scoped, opt-in, keyless App',()=>{
  it.each(files)('%s gates each exact-main job and requests only its role permissions',name=>{
    const w=load(name);
    expect(w.permissions['id-token']).toBe('write');
    expect(w.concurrency['cancel-in-progress']).toBe(false);
    expect(JSON.stringify(w)).not.toContain('secrets.GH_AUTOMATION_PAT');
    expect(JSON.stringify(w)).not.toMatch(/private-key:|allowed_non_write_users|allowed_bots/);
    for(const [key,job] of Object.entries(w.jobs)){
      expect(job.if).toContain("github.repository == 'Mohan-Pednekar-Studio/tens'");
      expect(job.if).toContain("github.repository_id == '342028987'");
      expect(job.if).toContain("github.ref == 'refs/heads/main'");
      expect(job.if).toContain("vars.TENS_MAINTENANCE_APP_ENABLED == 'true'");
      if(w.on.workflow_run){
        expect(job.if).toContain('github.event.workflow_run.head_repository.id == 342028987');
        expect(job.if).toContain("github.event.workflow_run.head_branch == 'main'");
      }
      const mint=job.steps.find(s=>String(s.uses).startsWith('actions/create-github-app-token@'));
      expect(mint.uses).toBe('actions/create-github-app-token@acaece7d8da19e4b5d04e168913c70a76932682e');
      expect(mint.with.owner).toBe('Mohan-Pednekar-Studio');
      expect(mint.with.repositories).toBe('tens');
      expect(mint.with['client-id']).toBe('${{ vars.TENS_MAINTENANCE_APP_CLIENT_ID }}');
      expect(mint.with['skip-token-revoke']).toBe(false);
      expect(Object.fromEntries(Object.entries(mint.with).filter(([k])=>k.startsWith('permission-')).map(([k,v])=>[k.slice(11),v]))).toEqual(expected[`${name}/${key}`]);
      const guard=job.steps[job.steps.indexOf(mint)+1];
      expect(guard.env.APP_TOKEN).toBe(`\${{ steps.${mint.id}.outputs.token }}`);
      expect(guard.run).toContain('test -n "$APP_TOKEN"');
      const claude=job.steps.find(s=>String(s.uses).startsWith('anthropics/claude-code-action@'));
      if(claude){expect(claude.with.github_token).toBe('${{ steps.maintenance-app.outputs.token }}');expect(claude.env.GH_TOKEN).toBe(claude.with.github_token);}
      const checkout=job.steps.find(s=>String(s.uses).startsWith('actions/checkout@'));
      if(checkout&&name!=='devin-autonomous-maintenance')expect(checkout.with.token).toBe('${{ steps.maintenance-app.outputs.token }}');
    }
  });
  it('does not give the maintenance agent a secret-scanning or admin credential',()=>{
    const w=load('autonomous-maintenance');
    const steps=w.jobs.maintenance.steps;
    for(const name of ['Backlog issue hygiene','Sync release milestones','Verify maintainer checklist (#62)'])expect(steps.find(s=>s.name===name).env.GH_TOKEN).toBe('${{ github.token }}');
    const guard=steps.find(s=>s.id==='guard');
    expect(guard.run).toContain('hide_secret=true');
    expect(guard.run).toContain('(unavailable — secret-scanning alert fetch failed;');
    expect(w.permissions['security-events']).toBe('read');
    expect(guard.env.GH_TOKEN).toBe('${{ secrets.GITHUB_TOKEN }}');
  });
  it('preserves the one-shot MAIN CI retry and the separate non-workflow-writing healer',()=>{
    const w=load('main-ci-heal');
    expect(w.jobs['rerun-check'].if).toContain('github.event.workflow_run.run_attempt == 1');
    expect(w.jobs['diagnose-fix'].if).toContain('github.event.workflow_run.run_attempt >= 2');
    const rerun=w.jobs['rerun-check'].steps.find(s=>s.name==='Rerun failed jobs once');
    expect(rerun.env.GH_TOKEN).toBe('${{ steps.rerun-app.outputs.token }}');
    expect(rerun.run).toContain('gh run rerun "$RUN_ID" --failed');
  });
  it('keeps Devin and rollback manual-only; Devin earns a fresh credential with a bounded write phase',()=>{
    for(const name of ['devin-autonomous-maintenance','revert-deploy'])expect(Object.keys(load(name).on)).toEqual(['workflow_dispatch']);
    const steps=load('devin-autonomous-maintenance').jobs.maintenance.steps;
    const c=steps.find(s=>String(s.uses).startsWith('actions/checkout@'));
    const m=steps.find(s=>s.id==='maintenance-app');
    const a=steps.find(s=>s.name==='Run Devin CLI maintenance task');
    expect(c.with['persist-credentials']).toBe(false);
    expect(steps.indexOf(m)).toBe(steps.indexOf(a)-2);
    expect(a['timeout-minutes']).toBeLessThan(60);
    expect(a.env.GH_TOKEN).toBe('${{ steps.maintenance-app.outputs.token }}');
    expect(a.run).toContain('gh auth setup-git --hostname github.com');
  });
});
