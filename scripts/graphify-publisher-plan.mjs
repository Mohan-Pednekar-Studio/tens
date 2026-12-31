/** Provider-neutral validation of a staged Graphify update. No network, token,
 * branch, commit, or publication operation is performed by this helper. */
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {isAbsolute} from 'node:path';
const SHA=/^[0-9a-f]{40}$/;
const versionPattern=/^[0-9]+(?:\.[0-9]+)*$/;
const require=(ok,message)=>{if(!ok)throw new Error(message);};
const versionParts=v=>{
  require(typeof v==='string'&&v.length<=64&&versionPattern.test(v),'Invalid Graphify version');
  return v.split('.').map(x=>BigInt(x));
};
export function newerVersion(latest,pinned) {
  const next=versionParts(latest);
  if(pinned==='')return true;
  const old=versionParts(pinned);
  for(let i=0;i<Math.min(next.length,old.length);i++){
    if(next[i]!==old[i])return next[i]>old[i];
  }
  return next.length>old.length;
}
export const branchFor=latest=>{
  versionParts(latest);
  return 'chore/graphify-upgrade-'+latest;
};
const allowedPath=path=>path.startsWith('graphify-out/')&&path.length<=512&&!/[\u0000-\u001f\u007f\\]/.test(path)&&
  path.split('/').every(part=>part!==''&&part!=='.'&&part!=='..'&&!['.git','.gitconfig','.gitmodules','.gitattributes'].includes(part.toLowerCase()));
function exactPaths(paths){
  require(paths.length>0&&new Set(paths).size===paths.length&&paths.includes('graphify-out/graph.json'),'Incomplete or duplicated Graphify paths');
  return paths;
}
export function validatePatchNumstat(raw) {
  require(Buffer.isBuffer(raw)&&raw.length>0&&raw.at(-1)===0,'Missing or incomplete patch path list');
  const records=new TextDecoder('utf-8',{fatal:true}).decode(raw).split('\0');
  require(records.pop()===''&&records.length>0,'Malformed patch path list');
  const paths=records.map(r=>{
    const m=/^(?:[0-9]+|-)\t(?:[0-9]+|-)\t(.+)$/.exec(r);
    require(m&&allowedPath(m[1]),'Patch changes an excluded or ambiguous path');
    return m[1];
  });
  return exactPaths(paths);
}
export function validateRawDiff(raw) {
  require(Buffer.isBuffer(raw)&&raw.length>0&&raw.at(-1)===0,'Missing or incomplete staged diff');
  const decoder=new TextDecoder('utf-8',{fatal:true});
  const entries=decoder.decode(raw).split('\0');
  require(entries.pop()===''&&entries.length%2===0&&entries.length>0,'Malformed staged diff');
  const paths=[];
  for(let i=0;i<entries.length;i+=2){
    const record=entries[i],path=entries[i+1];
    const m=/^:(100644|100755) (100644|100755) ([0-9a-f]{40}) ([0-9a-f]{40}) M$/.exec(record);
    require(m&&m[1]===m[2]&&m[3]!==m[4]&&!/^0{40}$/.test(m[3])&&!/^0{40}$/.test(m[4]),'Only existing regular-file modifications with unchanged modes are allowed');
    require(allowedPath(path),'Patch modifies an excluded path');
    paths.push(path);
  }
  return exactPaths(paths);
}
const stamp=text=>{
  // The graph is inert data; reject a duplicated graphify_version stamp even
  // if the JSON parser would silently choose the last one.
  require(typeof text==='string'&&(text.match(/"graphify_version"\s*:/g)||[]).length===1,'Missing/ambiguous Graphify stamp');
  const record=JSON.parse(text);
  return record.graph?.graphify_version;
};
export function inspectGraphifyIndex({expectedSha,latest,pinned,git}) {
  require(typeof expectedSha==='string'&&SHA.test(expectedSha)&&git(['rev-parse','HEAD']).trim()===expectedSha,'Checkout is not exact trusted source');
  require(newerVersion(latest,pinned),'Graphify version is not newer');
  const paths=validateRawDiff(git(['diff','--cached','--raw','-z','--no-abbrev','--no-renames','HEAD'],true));
  require(stamp(git(['show','HEAD:graphify-out/graph.json']))===pinned,'Base Graphify stamp differs from planned version');
  require(stamp(git(['show',':graphify-out/graph.json']))===latest,'Staged Graphify stamp differs from planned version');
  const tree=git(['write-tree']).trim();
  require(SHA.test(tree),'Staged tree not available');
  return {baseSha:expectedSha,tree,branch:branchFor(latest),paths};
}
export function inspectGraphifyPlan(args) {
  // Kept as an independently testable check for an ordinary staged tree.
  require(args.git(['diff','--name-only','-z']).length===0&&args.git(['ls-files','--others','--exclude-standard','-z']).length===0,'Unexpected unstaged or untracked paths');
  return inspectGraphifyIndex(args);
}
export function gitReader(cwd=process.cwd(),env=process.env){
  return (args,raw=false)=>execFileSync('git',['-c','core.hooksPath=/dev/null','-c','core.fsmonitor=false',...args],{
    cwd,env,encoding:raw?null:'utf8',maxBuffer:64*1024*1024,
  });
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  try{
    if(process.argv[2]==='--precheck'){
      require(process.argv.length===4,'Invalid patch precheck input');
      const paths=validatePatchNumstat(gitReader()(['apply','--numstat','-z',process.argv[3]],true));
      console.log(JSON.stringify({fileCount:paths.length}));process.exit(0);
    }
    const {GRAPHIFY_BASE_SHA:expectedSha,GRAPHIFY_LATEST:latest,GRAPHIFY_PINNED:pinned}=process.env;
    // Live publisher only permits validation against an explicit isolated
    // index. It never reads a patched working tree or executes patch content.
    require(process.argv[2]==='--index-only'&&process.argv.length===3&&
      typeof process.env.GIT_INDEX_FILE==='string'&&isAbsolute(process.env.GIT_INDEX_FILE),'Missing isolated Git index');
    const plan=inspectGraphifyIndex({expectedSha,latest,pinned,git:gitReader()});
    // Values emitted for later steps are bounded hexadecimal IDs/validated branch.
    console.log(JSON.stringify({baseSha:plan.baseSha,tree:plan.tree,branch:plan.branch,fileCount:plan.paths.length}));
  }catch{ console.error('Graphify publishing plan refused; no credential minted.');process.exitCode=1; }
}
