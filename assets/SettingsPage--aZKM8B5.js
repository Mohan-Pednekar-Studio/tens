import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{t}from"./Switch-CiVMbA0d.js";import{B as n,Di as r,F as i,Ft as a,Gt as o,Ht as s,Jt as c,K as l,Kt as u,N as d,Oi as f,P as p,Pt as m,Sr as h,Ti as ee,U as te,Ut as g,Vt as _,W as v,Wt as y,Xt as b,Yt as x,Z as S,_a as C,bi as w,ci as T,ct as ne,ft as E,gt as re,ha as D,ht as O,j as k,jr as A,lt as j,mt as M,n as N,oi as P,ot as ie,q as F,qt as I,st as ae,t as L,ut as R,va as oe,wi as z,xi as B,ya as se}from"./index-D2n1vvKz.js";var V=e(se(),1),H=ee(),ce=D.input`
  accent-color: ${e=>e.theme.color.accent};
  cursor: pointer;
  display: block;
  margin: 0;
  min-height: 2.75rem;
  width: 100%;

  &:focus-visible {
    border-radius: ${e=>e.theme.radius.sm};
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,le=D.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function ue({seconds:e,onCommit:t}){let n=(0,V.useRef)(null),[r,i]=(0,V.useState)(null),a=r??e;return(0,V.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(ce,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,H.jsxs)(le,{"aria-hidden":`true`,children:[(0,H.jsxs)(`span`,{children:[3,` s`]}),(0,H.jsxs)(`strong`,{children:[a,` s`]}),(0,H.jsxs)(`span`,{children:[15,` s`]})]})]})}var U=D(v)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,W=D.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,de=D.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,fe=D.input`
  background: ${e=>e.theme.color.surfaceSunken};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color.text};
  flex: 1;
  font-family: ${e=>e.theme.font.body};
  font-size: 0.9rem;
  min-width: 10rem;
  padding: 0.5rem 0.65rem;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,G=D.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,K={another_device_active:`Another device is editing this account.`,account_changed:`Reconnect to your Game Center account.`,pending_operation_superseded:`Another device changed this account. Your previous request needs reconciliation.`,pending_operation:`Waiting for the previous online change.`,invalid_slot_name:`Enter a valid game name.`,online_slot_locked:`This game is not unlocked on native.`};function pe({account:e,slotId:t}){let[n,r]=(0,V.useState)(null),[i,a]=(0,V.useState)(``),[o,s]=(0,V.useState)(!1),[c,l]=(0,V.useState)(null),u=(0,V.useCallback)(async(n=!1)=>{if(!e){l(`not_configured`);return}s(!0);let i=await e.refresh({takeover:n});s(!1),i.ok?(r(i.status),a(i.status.names[t]??``),l(null)):l(i.reason)},[e,t]);(0,V.useEffect)(()=>{u()},[u]);let d=n?.names[t],f=!!(d&&i.trim()!==d),p=N(i.trim());return(0,H.jsxs)(U,{"aria-label":`online game slots`,children:[(0,H.jsx)(`h2`,{children:`Game slots`}),n&&L(n.names).map(e=>(0,H.jsxs)(W,{role:`group`,"aria-label":e.name,children:[(0,H.jsx)(`strong`,{children:e.name}),(0,H.jsx)(G,{children:e.unlocked&&e.id===t?`Active`:`Locked`})]},e.id)),d?(0,H.jsxs)(de,{onSubmit:async n=>{if(n.preventDefault(),o||!f||!p||c||!e)return;s(!0);let u=await e.renameSlot(t,i);s(!1),u.ok?(r(u.status),a(u.status.names[t]),l(null)):l(u.reason)},children:[(0,H.jsx)(fe,{"aria-label":`Game name`,value:i,disabled:o||!!c,onChange:e=>a(e.target.value),maxLength:128,autoComplete:`off`}),f&&(0,H.jsx)(w,{type:`submit`,variant:`primary`,disabled:o||!p||!!c,children:(0,H.jsx)(B,{children:`Save`})})]}):!c&&(0,H.jsx)(G,{children:`Checking online progress…`}),o&&d&&(0,H.jsx)(G,{role:`status`,children:`Saving…`}),c&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(G,{$error:!0,role:`alert`,children:K[c]??`Could not confirm the online account.`}),(0,H.jsx)(w,{type:`button`,variant:`neutral`,disabled:o,onClick:()=>void u(c===`another_device_active`),children:(0,H.jsx)(B,{children:c===`another_device_active`?`Continue here`:`Reconnect`})})]})]})}var q=36e5,J=[[1,1,`1 hour`],[4,2,`4 hours`],[12,6,`12 hours`],[24,12,`1 day`],[168,24,`1 week`]],Y=e=>Number.isFinite(e)?Math.max(0,e):0,me=e=>Math.max(Y(e.purge?.count),Y(e.achievements?.counters?.purges)),he=e=>Math.max(Y(e.intro?.capacity),Y(e.intro?.foundryResetCaps?.capacity)),ge=e=>e===!0||Y(e)>0,_e=e=>Object.fromEntries(Object.entries(e.daily?.results??{}).flatMap(([e,t])=>Object.entries(t??{}).filter(([,e])=>e?.won===!0).map(([t])=>[e+`/`+t,!0]))),ve=e=>Object.fromEntries(Object.entries(e.hackathon?.problems??{}).filter(([,e])=>Y(e?.bestPoints)>0).map(([e,t])=>[e,t.bestPoints])),ye=e=>({factoryUnlocked:!!e?.intro?.mainGameUnlocked,streamBits:Y(e?.intro?.bits),streamCapacity:he(e??{}),diskSteps:Y(e?.intro?.unlockedDiskSteps),factoryBits:Y(e?.resources?.base),purgePoints:Y(e?.purge?.points),purges:me(e??{}),reboots:Y(e?.era?.count),kernels:Y(e?.eons?.balance),achievements:Object.values(e?.achievements?.earned??{}).filter(ge).length,challenges:Object.values(e?.challenges?.completed??{}).filter(ge).length,sprints:Object.keys(_e(e??{})).length,problems:Object.keys(ve(e??{})).length}),be=(e,t,n=Date.now(),r=null)=>{let i=(Array.isArray(e)?e:[]).filter(e=>e&&typeof e.key==`string`&&typeof e.version==`string`&&Number.isInteger(e.schemaVersion)&&e.schemaVersion>0&&e.schemaVersion<=t&&Number.isFinite(Date.parse(e.savedAt))),a=(r?.settled?J.filter(([e])=>e<168):J).map(([e,t,r])=>{let a=n-e*q;return{id:e,label:r,copy:i.filter(n=>n.key.startsWith(e+`-`)&&Date.parse(n.savedAt)<=a&&Date.parse(n.savedAt)>a-2*t*q).sort((e,t)=>Date.parse(t.savedAt)-Date.parse(e.savedAt))[0]??null}});for(let[e,t]of[[`previous-device`,`Previous device copy`],[`previous-cloud`,`Previous iCloud copy`]]){let n=i.find(t=>t.key===e);n&&a.push({id:e,label:t,copy:n})}return a},xe=D.section`
  display: grid;
  gap: .55rem;
  min-width: 0;

  p, ul, h3, h4 { margin: 0; overflow-wrap: anywhere; }
  form { align-items: end; display: flex; flex-wrap: wrap; gap: .45rem; }
  form label { display: grid; flex: 1 1 10rem; gap: .2rem; }
  form input { background: transparent; border: 1px solid ${e=>e.theme.color.border};
    border-radius: .5rem; color: ${e=>e.theme.color.text}; font: inherit; min-height: 44px; min-width: 0; padding-inline: .5rem; }
  form button { flex: 0 1 auto; width: auto; }
  ul { display: grid; gap: .2rem; list-style: none; padding: 0; }
  small { color: ${e=>e.theme.color.textMuted}; display: block; }
`,Se=D(W)`
  flex-wrap: nowrap;
  gap: .75rem;
  min-height: 44px;
`,X=D.button`
  background: transparent;
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: .5rem;
  color: ${e=>e.theme.color.text};
  cursor: pointer;
  font: inherit;
  min-height: 44px;
  min-width: 44px;
  overflow-wrap: anywhere;
  padding: .35rem .6rem;
  text-align: start;
  width: 100%;
  &:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
  &:disabled { opacity: .6; cursor: default; }
`,Ce=D.dl`
  display: grid;
  gap: .3rem;
  margin: 0;
  > div { display: flex; flex-wrap: wrap; gap: .2rem .8rem; justify-content: space-between; }
  dd { margin: 0; }
`,Z=e=>Object.assign(Error(e),{code:e}),we=(e,t)=>Date.parse(t.savedAt)-Date.parse(e.savedAt),Te=e=>e&&typeof e.id==`string`&&typeof e.name==`string`&&typeof e.version==`string`&&Number.isFinite(Date.parse(e.savedAt)),Ee=e=>Number.isFinite(Date.parse(e))?new Date(e).toLocaleString():null,De=e=>{let t=Math.max(0,Math.round((Date.now()-Date.parse(e))/6e4));if(t<1)return`Just now`;let n=t>=1440?[Math.floor(t/1440),`day`]:t>=60?[Math.floor(t/60),`hour`]:[t,`minute`];return new Intl.RelativeTimeFormat(void 0,{numeric:`auto`}).format(-n[0],n[1])},Oe=e=>`${e.id}:${e.snapshotKey??`latest`}:${e.version}`,ke=({savedAt:e})=>(0,H.jsxs)(`small`,{children:[De(e),` · `,(0,H.jsx)(`time`,{dateTime:e,children:Ee(e)})]}),Ae=({state:e})=>{let t=ye(e),n=[[t.factoryUnlocked?`Factory balance`:`Data Stream balance`,T(t.factoryUnlocked?t.factoryBits:t.streamBits)],[`Stream capacity`,T(t.streamCapacity)],[`Achievements`,t.achievements],...t.factoryUnlocked?[[`Purges`,t.purges],[`Purge Points`,P(t.purgePoints)],[`Challenges cleared`,t.challenges]]:[],...t.reboots?[[`Reboots`,t.reboots]]:[],...t.sprints?[[`Sprints won`,t.sprints]]:[],...t.problems?[[`Problems scored`,t.problems]]:[]];return(0,H.jsx)(Ce,{children:n.map(([e,t])=>(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`dt`,{children:e}),(0,H.jsx)(`dd`,{children:t})]},e))})};function je({backend:e,game:t,slotId:n,sync:r}){let i=(0,V.useId)(),a=(0,V.useId)(),o=(0,V.useId)(),[s,c]=(0,V.useState)(!1),[l,u]=(0,V.useState)(!1),[d,f]=(0,V.useState)(null),[p,m]=(0,V.useState)(null),[h,ee]=(0,V.useState)(r.deviceName),g=e=>{e.preventDefault(),N(async e=>{if(!await r.renameDevice(h))throw Z(`storage_error`);e()&&m(`Device name saved.`)})},[_,v]=(0,V.useState)(null),[y,b]=(0,V.useState)(null),[x,S]=(0,V.useState)(null),[C,w]=(0,V.useState)(()=>O(n)),[T,ne]=(0,V.useState)(!1),E=(0,V.useRef)(0),D=(0,V.useRef)(!1),k=(0,V.useRef)(null),A=t.savesMeta?.slots?.find(e=>e.id===n)?.name??`Game ${Number(n)+1}`;(0,V.useEffect)(()=>()=>{E.current+=1},[]);let N=async e=>{if(D.current)return;D.current=!0;let t=++E.current,r=()=>E.current===t&&M()===n;u(!0),f(null),m(null);try{await e(r)}catch(e){if(!r())return;f(R(e?.code??`server_error`)),[`backup_changed`,`account_changed`,`save_changed`].includes(e?.code)&&(b(null),v(null),S(null))}finally{D.current=!1,E.current===t&&u(!1)}},P=()=>N(async t=>{b(null),S(null),v(null),c(!0);let r=await e.deviceList({slotId:n});if(t()){if(typeof r?.accountToken!=`string`||!Array.isArray(r.entries))throw Z(`invalid_backup`);v({...r,entries:r.entries.filter(Te).sort(we)})}}),ie=async t=>{if(t.id===`local-prior`){let e=O(n);if(e?.savedAt!==t.savedAt||e?.payload!==t.payload)throw Z(`save_changed`);return e.payload}if(t.schemaVersion>3)throw Z(`incompatible_backup`);let r=await e.deviceRead({slotId:n,accountToken:t.accountToken,sourceId:t.id,version:t.version,...t.snapshotKey?{snapshotKey:t.snapshotKey}:{}});if(typeof r?.payload!=`string`)throw Z(`invalid_backup`);return r.payload},F=e=>N(async t=>{b(null);let n={...e,accountToken:_?.accountToken},r=await ie(n);if(!t())return;let i=re(r);if(!i.ok)throw Z(i.reason);b({...n,state:i.state})}),I=t=>N(async r=>{b(null),S(null);let i=_?.accountToken,a=await e.deviceHistory({slotId:n,accountToken:i,sourceId:t.id});if(!r())return;let o=be((Array.isArray(a?.entries)?a.entries:[]).filter(Te).map(e=>({...e,key:e.snapshotKey})),3);S({id:t.id,name:t.name,options:o})}),ae=()=>N(async e=>{let i=y;if(!i)return;let a=t.prepareICloudRestore();if(!a)throw Z(`save_changed`);let o=await ie(i);if(!e())return;let s=a(o,!0);if(!s?.ok)throw Z(s?.reason??`storage_error`);w(O(n)),b(null),m(`Replaced progress in ${A}. The previous local save is in Snapshots.`),k.current?.isConnected&&k.current.focus(),r.afterCopy(i.id===_?.localId&&!i.snapshotKey?{accountToken:i.accountToken,version:i.version}:null)}),L=()=>{D.current||b(null)},oe=e=>(0,H.jsx)(`li`,{children:(0,H.jsxs)(`section`,{"aria-label":e.name,children:[(0,H.jsx)(`h4`,{children:e.name}),(0,H.jsxs)(X,{"aria-label":`Review latest backup: ${e.name}`,disabled:l,onClick:()=>F(e),children:[`Latest backup `,(0,H.jsx)(ke,{savedAt:e.savedAt})]}),(0,H.jsxs)(X,{disabled:l,onClick:()=>I(e),children:[`View timed snapshots: `,e.name]}),x?.id===e.id&&(0,H.jsxs)(`section`,{"aria-label":`Timed snapshots: ${x.name}`,children:[(0,H.jsx)(`h4`,{children:`Timed snapshots`}),(0,H.jsx)(`ul`,{children:x.options.map(({id:e,label:t,copy:n})=>(0,H.jsx)(`li`,{children:(0,H.jsxs)(X,{disabled:l||!n,onClick:()=>F({...n,name:x.name}),children:[t,` `,n?(0,H.jsx)(ke,{savedAt:n.savedAt}):(0,H.jsx)(`small`,{children:`No saved snapshot`})]})},e))})]})]})},Oe(e)),z=_?.entries??[];return(0,H.jsxs)(xe,{"aria-label":`iCloud Backup`,children:[(0,H.jsx)(Se,{children:(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`p`,{id:i,children:`iCloud Backup`}),(0,H.jsx)(G,{id:a,children:r.busy?`Checking iCloud…`:j(r.status)}),Ee(r.savedAt)?(0,H.jsxs)(`small`,{children:[`Last backup: `,Ee(r.savedAt)]}):null]})}),r.status===`backup_changed`&&(0,H.jsxs)(X,{disabled:l||r.busy,onClick:()=>ne(!0),children:[`Back up this progress instead `,(0,H.jsx)(`small`,{children:`Replaces this device’s latest iCloud backup. Other devices don’t change.`})]}),(0,H.jsxs)(X,{ref:k,"aria-expanded":s,"aria-controls":o,disabled:l,onClick:()=>{s?(c(!1),b(null),S(null),f(null)):P()},children:[`Snapshots `,(0,H.jsx)(`small`,{children:`Restore a save from another device, or review this device’s backups.`})]}),s&&(0,H.jsxs)(`section`,{id:o,"aria-label":`Snapshots`,"aria-busy":l,children:[(0,H.jsxs)(`p`,{children:[`Showing backups for `,A,` (slot `,Number(n)+1,`).`]}),(0,H.jsx)(X,{disabled:l,onClick:P,children:`Refresh iCloud backups`}),(0,H.jsx)(`h3`,{children:`This device`}),(0,H.jsxs)(`form`,{onSubmit:g,children:[(0,H.jsxs)(`label`,{children:[`Device name `,(0,H.jsx)(`input`,{value:h??``,maxLength:40,onChange:e=>ee(e.target.value),placeholder:`Use Apple device type`})]}),(0,H.jsx)(X,{type:`submit`,disabled:l||(h??``).trim()===(r.deviceName??``),children:`Save device name`})]}),(0,H.jsxs)(`ul`,{children:[z.filter(e=>e.id===_?.localId).map(oe),C&&(0,H.jsx)(`li`,{children:(0,H.jsxs)(X,{disabled:l,onClick:()=>F({...C,id:`local-prior`,name:`Before last replacement`}),children:[`Before last replacement `,(0,H.jsx)(ke,{savedAt:C.savedAt})]})})]}),(0,H.jsx)(`h3`,{children:`Other devices`}),(0,H.jsx)(`ul`,{children:z.filter(e=>e.id!==_?.localId).map(oe)}),_&&!z.some(e=>e.id!==_.localId)&&(0,H.jsx)(`p`,{children:`No other device backups yet.`})]}),(0,H.jsx)(te,{open:!!y,title:y?`Review ${y.name}`:`Review snapshot`,confirmLabel:`Replace progress on this device`,confirmVariant:`danger`,confirmDisabled:l,cancelDisabled:l,trackCancellation:!1,onConfirm:ae,onCancel:L,children:y&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(ke,{savedAt:y.savedAt}),(0,H.jsx)(Ae,{state:y.state}),(0,H.jsxs)(`p`,{children:[`Replacing progress overwrites `,A,` on this device only. The source does not change. A copy of your current progress is kept on this device.`]}),d&&(0,H.jsx)(G,{role:`alert`,children:d})]})}),(0,H.jsx)(te,{open:T,title:`Back up this progress instead?`,confirmLabel:`Replace this device’s backup`,confirmVariant:`danger`,confirmDisabled:r.busy,cancelDisabled:r.busy,trackCancellation:!1,onConfirm:async()=>{await r.backUpThisProgress()&&ne(!1)},onCancel:()=>ne(!1),children:(0,H.jsx)(`p`,{children:`The iCloud backup from this device will be replaced with the progress on this device now. Backups from other devices don’t change, and this device’s timed snapshots stay in Snapshots.`})}),l&&(0,H.jsx)(G,{role:`status`,children:`Checking iCloud…`}),d&&!y&&(0,H.jsx)(G,{role:`alert`,children:d}),p&&(0,H.jsx)(G,{role:`status`,children:p})]})}var Me=D.textarea`
  background: ${e=>e.theme.color.surfaceSunken};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color.text};
  font-family: monospace;
  font-size: 0.75rem;
  min-height: 6rem;
  padding: 0.5rem 0.65rem;
  resize: vertical;
  width: 100%;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,Ne={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`,purchase_required:`Lab Access is required to restore a backup.`},Pe=({game:e})=>{let[t,n]=(0,V.useState)(``),[r,i]=(0,V.useState)(null);return(0,H.jsxs)(U,{"aria-label":`back up progress section`,children:[(0,H.jsx)(`h2`,{children:`Back up progress`}),(0,H.jsx)(`p`,{children:`Keep a copy of your main game's progress. A file or pasted backup can only be opened in Sandbox with Lab Access.`}),(0,H.jsxs)(W,{children:[(0,H.jsx)(w,{onClick:async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},type:`button`,children:(0,H.jsx)(B,{children:`Copy backup`})}),(0,H.jsx)(w,{onClick:()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},type:`button`,children:(0,H.jsx)(B,{children:`Download file`})})]}),t&&(0,H.jsx)(Me,{"aria-label":`backup contents`,readOnly:!0,value:t}),r&&(0,H.jsx)(G,{$error:r.error,role:`status`,children:r.text})]})},Fe=({restoreBackup:e,unlocked:t})=>{let[n,r]=(0,V.useState)(``),[i,a]=(0,V.useState)(null),[o,s]=(0,V.useState)(!1),c=(0,V.useRef)(null),l=async t=>{if(!t.trim())return a({error:!0,text:`Paste a backup or choose a file first.`});if(window.confirm(`Replace your Sandbox progress with this backup? Your main game will not change.`)){s(!0);try{let n=await e(t);a(n.ok?{text:`Backup restored in Sandbox.`}:{error:!0,text:Ne[n.reason]??`Could not restore the backup in Sandbox.`}),n.ok&&r(``)}finally{s(!1)}}};return(0,H.jsxs)(U,{"aria-label":`sandbox tools section`,children:[(0,H.jsx)(`h2`,{children:`Restore backup`}),(0,H.jsx)(`p`,{children:`Restore from a file or pasted backup. This replaces Sandbox progress, not your main game.`}),t?(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(Me,{"aria-label":`backup contents`,disabled:o,onChange:e=>r(e.target.value),placeholder:`Paste a backup`,value:n}),(0,H.jsxs)(W,{children:[(0,H.jsx)(w,{disabled:o,onClick:()=>c.current?.click(),type:`button`,children:(0,H.jsx)(B,{children:`Choose file…`})}),(0,H.jsx)(w,{disabled:o||!n.trim(),onClick:()=>l(n),type:`button`,variant:`primary`,children:(0,H.jsx)(B,{children:`Restore backup`})}),(0,H.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,disabled:o,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,t){s(!0),a(null);try{r(await t.text())}catch{a({error:!0,text:`Could not open this file.`})}finally{s(!1)}}},ref:c,type:`file`})]}),i&&(0,H.jsx)(G,{$error:i.error,role:`status`,children:i.text})]}):(0,H.jsx)(`p`,{children:`Lab Access is included with Supporter. Exit Sandbox and open Settings → Purchases → Supporter to unlock it.`})]})},Ie=D.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;

  a {
    color: ${e=>e.theme.color.accent};
    border-radius: ${e=>e.theme.radius.sm};

    &:focus-visible {
      outline: 2px solid ${e=>e.theme.color.accent};
      outline-offset: 2px;
    }
  }
`,Le=({onTermsSkimmed:e,service:t=m()})=>{let[n,r]=(0,V.useState)(!1),[i,a]=(0,V.useState)(!1),[o,c]=(0,V.useState)(!1);(0,V.useEffect)(()=>{if(!t.adsAvailable)return;let e=!0;return t.adPrivacyOptionsRequired().then(t=>{e&&r(t)}),()=>{e=!1}},[t]);let l=async()=>{a(!0),c(!1);try{let e=await t.showAdPrivacyOptions();r(await t.adPrivacyOptionsRequired()),c(!e.ok)}catch{c(!0)}finally{a(!1)}},u=(0,V.useRef)(null),d=(0,V.useRef)(!1),f=(0,V.useRef)(e);return f.current=e,(0,V.useEffect)(()=>{let e=()=>{u.current!==null&&(document.visibilityState===`hidden`?d.current=!0:(d.current&&Date.now()-u.current<=3e3&&f.current?.(),u.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,H.jsxs)(U,{"aria-label":`legal section`,children:[(0,H.jsx)(`h2`,{children:`Legal`}),(0,H.jsxs)(Ie,{children:[(0,H.jsx)(`a`,{href:s,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,H.jsx)(`a`,{href:y,onClick:()=>{u.current=Date.now(),d.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]}),n&&(0,H.jsx)(w,{disabled:i,onClick:l,type:`button`,variant:`neutral`,children:(0,H.jsx)(B,{children:`Ad privacy options`})}),o&&(0,H.jsx)(G,{role:`status`,$error:!0,children:`Ad privacy options couldn’t open. Try again.`})]})},Re=D(w)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,ze=D.span`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.15rem 0.45rem;
  justify-content: space-between;
  text-align: left;
  width: 100%;

  small {
    font-family: ${e=>e.theme.font.mono};
    font-variant-numeric: tabular-nums;
    font-size: ${e=>e.theme.type.scale.sm.size};
  }
`,Be=({kind:e,price:t,service:n=m(),onRestored:r})=>{let[i,a]=(0,V.useState)(!1),[o,s]=(0,V.useState)(null);if(!n.iapAvailable)return null;let c=e===`restore`,l=e===`sponsor`?`sponsorTip`:`supportTip`,u=c?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,d=async()=>{a(!0),s(null);try{let e=await(c?n.restore():n.purchase(l));if(e.ok){c&&r?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack||e.entitlements?.themeBundle||e.entitlements?.themes?.length);s({text:c?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||s({error:!0,text:c?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{s({error:!0,text:c?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{a(!1)}};return c?(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(W,{children:(0,H.jsx)(w,{disabled:i,onClick:d,type:`button`,variant:`ghost`,children:(0,H.jsx)(B,{children:i?`Restoring…`:u})})}),o&&(0,H.jsx)(G,{$error:o.error,role:`status`,children:o.text})]}):(0,H.jsxs)(`div`,{children:[(0,H.jsx)(Re,{disabled:i,onClick:d,type:`button`,variant:`neutral`,children:i?`Opening Store…`:(0,H.jsxs)(ze,{children:[u,t&&(0,H.jsx)(`small`,{children:t})]})}),o&&(0,H.jsx)(G,{$error:o.error,role:`status`,children:o.text})]})},Ve=D.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,He=D.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  color: ${e=>e.theme.color.accent};
  display: inline-flex;
  flex: 0 0 2.65rem;
  font: 700 1.15rem ${e=>e.theme.font.mono};
  height: 2.65rem;
  justify-content: center;
`,Ue=D.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,We=D.small`
  display: block;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,Ge=D.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,Ke=D.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;

  a, button {
    align-items: center;
    background: transparent;
    border: 1px solid ${e=>e.theme.color.border};
    border-radius: ${e=>e.theme.radius.sm};
    color: ${e=>e.theme.color.accent};
    display: inline-flex;
    font: inherit;
    font-size: ${e=>e.theme.type.scale.sm.size};
    min-height: 2.75rem;
    padding-inline: 0.7rem;
    text-decoration: none;

    &:focus-visible { outline: 2px solid currentColor; }
  }

  button { cursor: pointer; }
`,qe=D.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,Je=D.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,Ye=({service:e=m(),version:t=a})=>{let[n,r]=(0,V.useState)([]),[i,o]=(0,V.useState)(!1);return(0,V.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0,n=0,i=()=>{let i=++n;e.getSupportOffers().then(e=>{t&&i===n&&r(e)}).catch(()=>{})},a=e.subscribeEntitlements(i);return i(),()=>{t=!1,a()}},[e]),(0,H.jsxs)(U,{"aria-label":`about section`,children:[(0,H.jsx)(`h2`,{children:`About`}),(0,H.jsxs)(Ve,{children:[(0,H.jsx)(He,{"aria-hidden":`true`,children:`10`}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(Ue,{children:`TENS`}),(0,H.jsx)(We,{children:`The Exponential Number Sequence`}),(0,H.jsxs)(We,{children:[`Made by Mohan Pednekar · Version `,t]})]})]}),(0,H.jsxs)(Ge,{children:[(0,H.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,H.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,H.jsxs)(Ke,{children:[(0,H.jsx)(`button`,{type:`button`,onClick:()=>o(!0),children:`What’s new`}),(0,H.jsx)(`a`,{href:g,target:`_blank`,rel:`noopener noreferrer`,children:`TENS Website`}),(0,H.jsx)(`a`,{href:`${g}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`})]}),n.length>0&&(0,H.jsxs)(qe,{"aria-label":`Support TENS`,role:`group`,children:[(0,H.jsx)(`h3`,{children:`Support TENS`}),(0,H.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,H.jsx)(Je,{children:n.map(({key:t,price:n})=>(0,H.jsx)(Be,{kind:t===`sponsorTip`?`sponsor`:`fund`,price:n,service:e},t))})]}),i&&(0,H.jsx)(k,{version:t,initialView:`full`,onClose:()=>o(!1)})]})},Xe=()=>null,Ze=[{id:`default`,name:`Trailer bars`,image:`data:image/png;base64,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`},{id:`powerOfTen`,name:`10ⁿ`,detail:`10 to the power of n`,image:`data:image/png;base64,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`}],Qe=e=>Ze.find(t=>t.id===e)?.name??`Custom`,$e=D.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
`,et=D(w)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  padding: 0.55rem 0.25rem;
  min-width: 0;

  img {
    width: min(3rem, 100%);
    aspect-ratio: 1;
    border-radius: 22%;
  }

  small { color: inherit; }
`;function tt(){let[e]=(0,V.useState)(Xe),[t,n]=(0,V.useState)(null),[r,i]=(0,V.useState)(!1),[a,o]=(0,V.useState)(``),s=(0,V.useRef)(0),c=(0,V.useRef)(!1),l=(0,V.useCallback)(async()=>{if(!e||c.current)return;let t=++s.current;try{let r=await e.read();t===s.current&&n(r)}catch{}},[e]);return(0,V.useEffect)(()=>{if(!e)return;l();let t=()=>{document.visibilityState===`visible`&&l()};return document.addEventListener(`visibilitychange`,t),()=>{s.current+=1,document.removeEventListener(`visibilitychange`,t)}},[e,l]),t?.supported?{selected:t.selected,label:Qe(t.selected),changing:r,error:a,select:async r=>{if(!e||!t?.supported||c.current||t.selected===r)return;let a=++s.current;c.current=!0,i(!0),o(``);try{let t=await e.select(r);if(a!==s.current)return;n(t),t.selected!==r&&o(`The device did not switch icons. Try again.`)}catch{if(a!==s.current)return;o(`Could not change the app icon. Try again.`);try{let t=await e.read();a===s.current&&n(t)}catch{}}finally{c.current=!1,a===s.current&&i(!1)}},refresh:l}:null}function nt({setting:e}){return(0,H.jsxs)(U,{"aria-label":`App icon choices`,children:[(0,H.jsx)(`h2`,{children:`App Icon`}),(0,H.jsx)($e,{role:`group`,"aria-label":`Home Screen icon`,children:Ze.map(({id:t,name:n,detail:r,image:i})=>(0,H.jsxs)(et,{"aria-label":r??n,"aria-pressed":e.selected===t,disabled:e.changing,onClick:()=>void e.select(t),type:`button`,variant:e.selected===t?`primary`:`neutral`,children:[(0,H.jsx)(`img`,{alt:``,src:i}),(0,H.jsx)(`span`,{children:n}),t==="default"&&(0,H.jsx)(`small`,{children:`Default`})]},t))}),e.changing&&(0,H.jsx)(G,{role:`status`,children:`Waiting for your device…`}),e.error&&(0,H.jsx)(G,{role:`alert`,children:e.error})]})}var rt=Object.freeze([..._.map(o),`themeBundle`]),it=(e,t=m())=>{let[n,r]=(0,V.useState)({});return(0,V.useEffect)(()=>{if(!e)return;let n=!0;return Promise.resolve(t.getPrices?.(rt)).then(e=>{n&&r(e??{})}).catch(()=>{}),()=>{n=!1}},[e,t]),n},at=D.div`
  border: 1px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`,ot=`The store could not complete that. Please try again.`,st=`All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.`,ct=e=>e?`All themes · ${e}`:`All themes`,lt=(e,t)=>{let[n,r]=(0,V.useState)(!1),[i,a]=(0,V.useState)(null);return{busy:n,status:i,setStatus:a,run:async n=>{r(!0),a(null);try{let r=await n();r.ok&&t(r.entitlements)?e?.():r.ok?a({error:!1,text:`No purchase of this was found.`}):r.cancelled||a({error:!0,text:ot})}catch{a({error:!0,text:ot})}finally{r(!1)}}}},ut=({style:e,prices:t={},onBought:n,onStop:r,service:i=m()})=>{let{busy:a,status:s,setStatus:c,run:l}=lt(()=>n?.(e),t=>!!(t?.themeBundle||t?.themes?.includes(e))),{label:u}=I[e],d=t[o(e)];return(0,V.useEffect)(()=>{c(null)},[e,c]),(0,H.jsxs)(at,{"aria-label":`theme shop`,children:[(0,H.jsxs)(G,{children:[`Previewing `,u,`. Buy it to keep it, or get every style with All themes.`]}),(0,H.jsxs)(W,{children:[(0,H.jsx)(w,{"aria-label":`buy ${u} style`,disabled:a,onClick:()=>l(()=>i.purchase(o(e))),type:`button`,variant:`primary`,children:(0,H.jsx)(B,{children:d?`Buy ${u} · ${d}`:`Buy ${u}`})}),(0,H.jsx)(w,{"aria-label":`buy all themes`,disabled:a,onClick:()=>l(()=>i.purchase(`themeBundle`)),type:`button`,variant:`neutral`,children:(0,H.jsx)(B,{children:ct(t.themeBundle)})})]}),(0,H.jsxs)(W,{children:[(0,H.jsx)(w,{"aria-label":`restore purchases`,disabled:a,onClick:()=>l(()=>i.restore()),type:`button`,variant:`ghost`,children:(0,H.jsx)(B,{children:`Restore purchases`})}),(0,H.jsx)(w,{"aria-label":`stop preview`,disabled:a,onClick:()=>r?.(),type:`button`,variant:`ghost`,children:(0,H.jsx)(B,{children:`Stop preview`})})]}),(0,H.jsx)(G,{children:st}),s&&(0,H.jsx)(G,{$error:s.error,role:`status`,children:s.text})]})},dt=({price:e,service:t=m()})=>{let n=e=>!!e?.themeBundle,[r,i]=(0,V.useState)(!1),{busy:a,status:o,run:s}=lt(()=>i(!0),n);return r?(0,H.jsx)(G,{role:`status`,children:`Every style is yours, and ads are gone. Thank you!`}):(0,H.jsxs)(at,{"aria-label":`all themes`,children:[(0,H.jsx)(W,{children:(0,H.jsx)(w,{"aria-label":`buy all themes`,disabled:a,onClick:()=>s(()=>t.purchase(`themeBundle`)),type:`button`,variant:`primary`,children:(0,H.jsx)(B,{children:ct(e)})})}),(0,H.jsx)(G,{children:st}),o&&(0,H.jsx)(G,{$error:o.error,role:`status`,children:o.text})]})},ft=D.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,pt=D(W)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,mt=D.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 0;
  flex: 1;

  strong {
    color: ${e=>e.theme.color.text};
    font-size: 0.95rem;
  }

  span {
    color: ${e=>e.theme.color.textMuted};
    font-size: 0.75rem;
  }
`;D.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,D.li`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
  padding: 0.5rem 0.6rem;

  strong {
    color: ${e=>e.theme.color.text};
  }

  span {
    color: ${e=>e.theme.color.textMuted};
    font-size: 0.8rem;
  }
`,D.svg`
  display: block;
  height: 64px;
  width: 100%;
`,D.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`;var ht=D.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  margin-inline-start: auto;
  max-width: 100%;

  & > button {
    font-size: 0.78rem;
    min-height: max(44px, 2.75rem);
    min-inline-size: max(44px, 2.75rem);
    padding: 0.2em 0.5em;
  }
`,gt=D.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,_t=D.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,vt=D.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,yt=D.button`
  align-items: stretch;
  background: ${e=>e.$preview.color.page};
  border: 2px solid ${e=>e.$selected?e.$preview.color.accent:e.$preview.color.border};
  border-radius: ${e=>e.theme.radius.md};
  box-shadow: ${e=>e.$selected?`0 0 0 2px ${e.$preview.color.accent}55`:`none`};
  color: ${e=>e.$preview.color.text};
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.5rem;
  text-align: start;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,bt=D.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,xt=D.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,St=D.span`
  font-size: 0.85rem;
  font-weight: 600;
`,Ct=D.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,wt=D.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,Tt=D.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
`,Et=Object.freeze({}),Dt=()=>!1,Ot=c.map(e=>({...e,styles:e.styles.filter(e=>ae(e))})).filter(e=>e.styles.length>0),kt=(0,V.memo)(({value:e,previewing:t=null,isLocked:n=Dt,prices:r=Et,onChange:i,onPreview:a})=>{let o=oe();return(0,H.jsx)(_t,{role:`group`,"aria-label":`theme style`,children:Ot.map(s=>(0,H.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${s.id}`,children:[(0,H.jsx)(vt,{id:`style-section-${s.id}`,children:s.label}),(0,H.jsx)(gt,{children:s.styles.map(s=>{let c=b[`${s}:${o?.mode}`]??x(o?.mode,s),{label:l,description:u}=I[s],d=n(s),f=(t??e)===s;return(0,H.jsxs)(yt,{$preview:c,$selected:f,"aria-label":d?`preview ${l} style (locked)`:`use ${l} style`,"aria-pressed":f,onClick:()=>d?a?.(s):i?.(s),type:`button`,children:[(0,H.jsxs)(bt,{"aria-hidden":`true`,$preview:c,children:[(0,H.jsx)(xt,{$color:c.color.accent,$glow:!!c.game}),(0,H.jsx)(xt,{$color:c.color.good,$width:`1.4rem`}),(0,H.jsx)(xt,{$color:c.color.warn})]}),(0,H.jsxs)(St,{children:[f&&(0,H.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),l]}),(0,H.jsx)(Ct,{$preview:c,children:u}),d&&(0,H.jsxs)(Tt,{$preview:c,children:[`🔒 `,r[`theme:${s}`]??`Locked`]})]},s)})})]},s.id))})});kt.displayName=`StylePicker`;var At=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},jt=D.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,Mt=D.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${r}
`,Q=({label:e,landmark:t=!1,footer:n,children:r})=>V.Children.toArray(r).length===0?null:(0,H.jsxs)(`div`,{role:t?`region`:void 0,"aria-label":t?e:void 0,children:[e&&(0,H.jsx)(jt,{children:e}),(0,H.jsx)(Mt,{children:r}),n]}),Nt=D.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,Pt=D.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0.45rem 0.2rem 0;
`,Ft=({cloudAvailable:e,iCloudAvailable:t,iCloudPending:n})=>(0,H.jsx)(Pt,{children:t?`No automatic transfer between web and apps.`:e||n?`No automatic transfer between devices or platforms.`:`Progress stays on this device.`}),It=C`
  align-items: center;
  background: none;
  border: 0;
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.text};
  display: flex;
  font: inherit;
  gap: 0.65rem;
  min-height: 2.9rem;
  padding: 0.45rem 0.75rem;
  text-align: left;
  width: 100%;
`,Lt=D.button`
  ${It}
  cursor: pointer;
  ${e=>e.$selected&&C`
    background: ${e.theme.color.surfaceSunken};
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,Rt=D.div`
  ${It}
  flex-wrap: wrap;
  gap: 0.35rem 0.45rem;
`,zt=D.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  min-height: 2.75rem;

  /* Keep the compact switch track, but make the whole 44px row-height
     around the control respond to touch without changing keyboard semantics. */
  & > button[role="switch"]::before {
    content: "";
    position: absolute;
    inset: -0.625rem -0.1rem;
  }

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,Bt=D.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,Vt=D.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow-wrap: anywhere;
`,Ht=D.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow-wrap: anywhere;
  text-align: end;
`,Ut=D.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;

  @media (prefers-reduced-motion: reduce) { transition: none; }
`,Wt=D.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  padding: 0.6rem 0.75rem 0.75rem;

  & > section {
    background: transparent;
    border: 0;
    box-shadow: none;
    padding: 0;
  }

  & > section > h2 {
    clip: rect(0 0 0 0);
    clip-path: inset(50%);
    height: 1px;
    overflow: hidden;
    position: absolute;
    white-space: nowrap;
    width: 1px;
  }
`,Gt=D(Wt)`
  border-top: 0;
`,Kt=D(Wt)`
  ${e=>e.$panel&&C`
    border-top: 0;
    padding: 0.75rem 0.85rem 0.9rem;
  `}
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>i?(0,H.jsx)(Nt,{children:(0,H.jsxs)(Rt,{$danger:r,children:[(0,H.jsx)(Bt,{"aria-hidden":`true`,children:e}),(0,H.jsx)(Vt,{children:t}),i]})}):(0,H.jsx)(qt,{danger:r,icon:e,label:t,onOpen:a,value:n,children:o}),qt=({icon:e,label:t,value:n,danger:r,onOpen:i,children:a})=>{let{open:o,wide:s,toggle:c,render:l,controls:u}=F(t,{title:t}),d=(0,V.useId)(),f=n!=null&&n!==``;return(0,H.jsxs)(Nt,{children:[(0,H.jsxs)(Lt,{$danger:r,$selected:s&&o,"aria-controls":u,"aria-expanded":o,"aria-describedby":f?d:void 0,"aria-label":`${t} settings`,onClick:e=>{o||i?.(),c(e)},type:`button`,children:[(0,H.jsx)(Bt,{"aria-hidden":`true`,children:e}),(0,H.jsx)(Vt,{children:t}),f&&(0,H.jsx)(Ht,{id:d,children:n}),(0,H.jsx)(Ut,{$open:o&&!s,"aria-hidden":`true`,children:`›`})]}),l((0,H.jsx)(Kt,{$panel:s,children:a}))]})},Jt=(0,V.memo)(function(){let[e,t]=(0,V.useState)(()=>p(d(new Date)));return(0,V.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(p(d(r)));let i=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,i.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,H.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,H.jsxs)(U,{"aria-label":`today’s thought`,children:[(0,H.jsx)(`h2`,{children:`Thought for the day`}),(0,H.jsx)(`p`,{children:e})]})}):null}),Yt=({onlineAccount:e=null,iCloudSync:r,achievementGestures:a,onAchievementGestureChange:o,achievementNotificationSeconds:s,onAchievementNotificationSecondsChange:c,game:d,gameHaptics:p,onReset:ee,onResetByteFoundry:te,onRestartPurge:g,onSandboxOpened:_,navSide:v=`left`,onNavSideChange:y,navigationStyle:b=`classic`,liquidGlassSupported:x=!1,onNavigationStyleChange:C,themePreference:T=`system`,onThemePreferenceChange:re,themeStyle:D=u,onThemeStyleChange:O,themeEntitlements:k=null,themePreview:j=null,onThemePreviewChange:M,themesForSale:N=ie,tabletSinglePage:P=!1})=>{let F=r?.backend??null,L=A(d.state),R=!!d.sandboxActive,[oe,se]=(0,V.useState)(``),[ce,le]=(0,V.useState)(null),[de,fe]=(0,V.useState)(!1),G=tt(),K=(0,V.useCallback)(e=>!ne(e,k,N),[k,N]),q=it(N&&!!O),J=!ae(D)||K(D)?u:D,Y=!!(j&&ae(j)&&K(j));(0,V.useEffect)(()=>()=>M?.(null),[M]),h(d.state,{kind:`googolReached`}),h(d.state,{kind:`storageUnlocked`});let me=d.state.prestigeMuseum??{history:[],pinnedIds:[]},he=new Set(me.pinnedIds??[]),ge=me.history??[];ge.filter(e=>he.has(e.id)),ge.slice(0,1);let _e=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&d.renameSaveSlot(e.id,t)},ve=e=>{L&&e.isActive||window.confirm(E(e))&&d.clearSlot(e.id)?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. The slot was not cleared.`)},[ye,be]=(0,V.useState)(0),xe=!!m().iapAvailable;return At(d.opsSamples??[],`money`),At(d.opsSamples??[],`prestigePoints`),(0,H.jsx)(l,{enabled:P,label:`Settings`,placeholder:`Pick a setting to see it here.`,children:(0,H.jsxs)(ft,{children:[(0,H.jsx)(S,{title:`Settings`}),d.onlineAuthoritative&&!R&&(0,H.jsx)(Q,{label:`Saved Progress`,children:(0,H.jsx)($,{icon:`💾`,label:`Game slots`,children:(0,H.jsx)(pe,{account:e,slotId:d.savesMeta?.activeSlotId})})}),!d.onlineAuthoritative&&(0,H.jsxs)(Q,{label:`Saved Progress`,footer:!R&&(0,H.jsx)(Ft,{cloudAvailable:!1,iCloudAvailable:!!F,iCloudPending:!!(r&&r.backend===void 0)}),children:[!R&&(0,H.jsx)($,{icon:`💾`,label:`Game slots`,value:d.saveSlots?.find(e=>e.isActive)?.name,children:(0,H.jsxs)(U,{"aria-label":`game slots section`,children:[(0,H.jsx)(`h2`,{children:`Game slots`}),(0,H.jsx)(`p`,{children:`Your current game on this device. Clear erases only this game.`}),!1,(d.saveSlots??[]).filter(e=>e.isActive).map(e=>(0,H.jsxs)(pt,{$active:e.isActive,children:[(0,H.jsxs)(mt,{children:[(0,H.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,H.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:`Locked`})]}),e.unlocked&&(0,H.jsxs)(W,{children:[!e.isActive&&(0,H.jsx)(w,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>d.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,H.jsx)(B,{children:`Play`})}),(0,H.jsx)(w,{"aria-label":`rename ${e.name}`,onClick:()=>_e(e),type:`button`,variant:`neutral`,children:(0,H.jsx)(B,{children:`Rename`})}),(0,H.jsx)(w,{"aria-label":`clear ${e.name}`,disabled:L&&e.isActive,onClick:()=>ve(e),title:L&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,H.jsx)(B,{children:`Clear…`})})]})]},e.id))]})}),!1,F&&!R&&(0,H.jsx)($,{icon:`☁`,label:`iCloud backup`,children:(0,H.jsx)(je,{backend:F,game:d,sync:r,slotId:d.savesMeta?.activeSlotId??`0`})},d.savesMeta?.activeSlotId),!R&&(0,H.jsx)($,{icon:`🗄`,label:`Back up progress`,children:(0,H.jsx)(Pe,{game:d})})]}),(0,H.jsxs)(Q,{label:`Display`,children:[(0,H.jsx)($,{icon:`🎨`,inline:(0,H.jsx)(ht,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,H.jsx)(w,{"aria-label":`use ${e} theme`,"aria-pressed":T===e,onClick:()=>re?.(e),type:`button`,variant:T===e?`primary`:`neutral`,children:(0,H.jsx)(B,{children:t})},e))}),label:`Theme`}),O&&(0,H.jsx)($,{icon:`✦`,label:`Style`,value:I[J]?.label??I.tens.label,children:(0,H.jsxs)(U,{"aria-label":`style settings`,children:[(0,H.jsx)(z,{as:`h2`,children:`Style`}),(0,H.jsx)(kt,{value:J,previewing:j,isLocked:K,prices:q,onChange:O,onPreview:M}),Y&&(0,H.jsx)(ut,{style:j,prices:q,onBought:O,onStop:()=>M?.(null)}),N&&!Y&&k&&!k.themeBundle&&(0,H.jsx)(dt,{price:q.themeBundle}),(0,H.jsxs)(wt,{children:[`Each style has a light and a dark version, picked by Theme above.`,N&&(k?.themeBundle?` All themes is yours, so every style is unlocked.`:` Tap a locked style to try it on.`)]})]})}),G&&(0,H.jsx)($,{icon:`◈`,label:`App Icon`,value:G.label,onOpen:G.refresh,children:(0,H.jsx)(nt,{setting:G})}),C&&(0,H.jsx)($,{icon:`◫`,label:`Navigation style`,value:b===`liquidGlass`?`Liquid Glass`:`Classic`,children:(0,H.jsxs)(U,{"aria-label":`navigation style settings`,children:[(0,H.jsx)(z,{as:`h2`,children:`Navigation style`}),(0,H.jsx)(ht,{role:`group`,"aria-label":`navigation style`,children:n.map(e=>(0,H.jsx)(w,{type:`button`,"aria-pressed":b===e,disabled:e===`liquidGlass`&&!x,variant:b===e?`primary`:`neutral`,onClick:()=>C(e),children:(0,H.jsx)(B,{children:e===`classic`?`Classic`:`Liquid Glass`})},e))}),!x&&(0,H.jsx)(wt,{children:`Liquid Glass requires a supported iOS 26+ app.`}),x&&b===`liquidGlass`&&(0,H.jsx)(wt,{children:`Liquid Glass appears on game pages.`})]})}),y&&(0,H.jsx)($,{icon:`◫`,label:`Navigation side`,inline:(0,H.jsx)(ht,{role:`group`,"aria-label":`navigation side`,children:i.map(e=>(0,H.jsx)(w,{"aria-label":`Navigation on the ${e}`,"aria-pressed":v===e,onClick:()=>y(e),type:`button`,variant:v===e?`primary`:`neutral`,children:(0,H.jsx)(B,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,H.jsxs)(Q,{label:`Feedback`,children:[p?.supported&&(0,H.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,H.jsxs)(U,{"aria-label":`haptic feedback`,children:[(0,H.jsx)(`h2`,{children:`Haptics`}),(0,H.jsxs)(zt,{children:[(0,H.jsx)(`span`,{children:`Taps`}),(0,H.jsx)(t,{type:`button`,$on:p.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":p.taps,onClick:()=>p.change(`taps`,!p.taps)})]}),(0,H.jsxs)(zt,{children:[(0,H.jsx)(`span`,{children:`Game events`}),(0,H.jsx)(t,{type:`button`,$on:p.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":p.events,onClick:()=>p.change(`events`,!p.events)})]})]})}),f.enabled&&c&&(0,H.jsx)($,{icon:`🏆`,label:`Achievement notifications`,value:`${s} s`,children:(0,H.jsxs)(U,{"aria-label":`achievement notification settings`,children:[(0,H.jsx)(`h2`,{children:`Achievement notifications`}),(0,H.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,H.jsx)(ue,{seconds:s,onCommit:c}),o&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)(zt,{children:[(0,H.jsx)(`span`,{children:`Swipe to dismiss`}),(0,H.jsx)(t,{type:`button`,$on:a.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":a.swipeDismiss,onClick:()=>o(`swipeDismiss`,!a.swipeDismiss)})]}),(0,H.jsxs)(zt,{children:[(0,H.jsx)(`span`,{children:`Tap to expand`}),(0,H.jsx)(t,{type:`button`,$on:a.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":a.tapExpand,onClick:()=>o(`tapExpand`,!a.tapExpand)})]})]})]})})]}),(0,H.jsxs)(Q,{label:`Game Tools`,children:[R&&(0,H.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,H.jsx)(Fe,{restoreBackup:d.restoreSandboxBackup,unlocked:d.onlineSandboxAvailable||!1})}),!1,!1,!1]}),!d.onlineAuthoritative&&(0,H.jsxs)(Q,{label:`Purchases`,landmark:!0,children:[!1,!1,xe&&(0,H.jsx)(Nt,{children:(0,H.jsx)(Gt,{children:(0,H.jsx)(Be,{kind:`restore`,onRestored:()=>be(e=>e+1)})})})]}),(0,H.jsxs)(Q,{label:`About`,children:[(0,H.jsx)($,{icon:`ℹ`,label:`About TENS`,children:(0,H.jsx)(Ye,{})}),(0,H.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,H.jsx)(Le,{onTermsSkimmed:()=>d.actions.recordEasterEgg?.(`termsSkimmed`)})}),(0,H.jsx)(Jt,{})]}),(0,H.jsx)(Q,{children:(0,H.jsx)($,{danger:!0,icon:`⚠`,label:R?`Reset Sandbox…`:`Reset & erase…`,children:(0,H.jsxs)(U,{"aria-label":`danger zone`,children:[(0,H.jsx)(`h2`,{children:R?`Reset Sandbox`:`Reset & erase`}),(0,H.jsx)(`p`,{children:R?`Reset Sandbox progress and start from the Byte Foundry.`:d.onlineAuthoritative?`Erase the current online game on all devices. Your other game slots and account attempts stay.`:(0,H.jsxs)(H.Fragment,{children:[`Erase progress in “`,d.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,H.jsxs)(w,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:L,onClick:ee,title:L?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,H.jsxs)(B,{children:[`↺ `,R?`Reset Sandbox…`:`Reset current game…`]}),(0,H.jsx)(z,{id:`settings-reset-description`,children:R?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),d.state.intro?.mainGameUnlocked&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,H.jsx)(w,{"aria-label":`Restart current Purge`,disabled:L,onClick:g,title:L?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,H.jsx)(B,{children:`↺ Restart current Purge…`})})]}),(0,H.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,H.jsxs)(w,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:L,onClick:te,title:L?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,H.jsx)(B,{children:`↺ Reformat Byte Foundry…`}),(0,H.jsx)(z,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!1]})})})]})})};export{Ft as ProgressPortabilityNote,kt as StylePicker,Yt as default};