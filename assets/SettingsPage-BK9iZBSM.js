import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{t}from"./Switch-CYDNBGzx.js";import{Ai as n,B as r,Ca as i,Dr as a,Ei as o,F as s,Ft as c,Gt as l,Ht as u,Ir as d,Jt as f,K as p,Kt as m,Mi as h,N as ee,Ni as te,P as g,Pt as _,Sa as v,Ti as y,U as ne,Ut as b,Vt as x,W as S,Wt as C,Xt as re,Yt as w,Z as T,ct as E,di as D,ft as ie,gt as O,ht as k,j as A,ki as j,lt as M,mt as N,n as P,ot as F,pi as I,q as L,qt as R,st as z,t as B,ut as V,xa as ae,ya as H}from"./index-tVpXEYO0.js";var U=e(i(),1),W=n(),oe=H.input`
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
`,se=H.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function ce({seconds:e,onCommit:t}){let n=(0,U.useRef)(null),[r,i]=(0,U.useState)(null),a=r??e;return(0,U.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(oe,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,W.jsxs)(se,{"aria-hidden":`true`,children:[(0,W.jsxs)(`span`,{children:[3,` s`]}),(0,W.jsxs)(`strong`,{children:[a,` s`]}),(0,W.jsxs)(`span`,{children:[15,` s`]})]})]})}var G=H(S)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,K=H.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,le=H.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,ue=H.input`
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
`,q=H.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,de={another_device_active:`Another device is editing this account.`,account_changed:`Reconnect to your Game Center account.`,pending_operation_superseded:`Another device changed this account. Your previous request needs reconciliation.`,pending_operation:`Waiting for the previous online change.`,invalid_slot_name:`Enter a valid game name.`,online_slot_locked:`This game is not unlocked on native.`};function fe({account:e,slotId:t}){let[n,r]=(0,U.useState)(null),[i,a]=(0,U.useState)(``),[s,c]=(0,U.useState)(!1),[l,u]=(0,U.useState)(null),d=(0,U.useCallback)(async(n=!1)=>{if(!e){u(`not_configured`);return}c(!0);let i=await e.refresh({takeover:n});c(!1),i.ok?(r(i.status),a(i.status.names[t]??``),u(null)):u(i.reason)},[e,t]);(0,U.useEffect)(()=>{d()},[d]);let f=n?.names[t],p=!!(f&&i.trim()!==f),m=P(i.trim());return(0,W.jsxs)(G,{"aria-label":`online game slots`,children:[(0,W.jsx)(`h2`,{children:`Game slots`}),n&&B(n.names).map(e=>(0,W.jsxs)(K,{role:`group`,"aria-label":e.name,children:[(0,W.jsx)(`strong`,{children:e.name}),(0,W.jsx)(q,{children:e.unlocked&&e.id===t?`Active`:`Locked`})]},e.id)),f?(0,W.jsxs)(le,{onSubmit:async n=>{if(n.preventDefault(),s||!p||!m||l||!e)return;c(!0);let o=await e.renameSlot(t,i);c(!1),o.ok?(r(o.status),a(o.status.names[t]),u(null)):u(o.reason)},children:[(0,W.jsx)(ue,{"aria-label":`Game name`,value:i,disabled:s||!!l,onChange:e=>a(e.target.value),maxLength:128,autoComplete:`off`}),p&&(0,W.jsx)(y,{type:`submit`,variant:`primary`,disabled:s||!m||!!l,children:(0,W.jsx)(o,{children:`Save`})})]}):!l&&(0,W.jsx)(q,{children:`Checking online progress…`}),s&&f&&(0,W.jsx)(q,{role:`status`,children:`Saving…`}),l&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(q,{$error:!0,role:`alert`,children:de[l]??`Could not confirm the online account.`}),(0,W.jsx)(y,{type:`button`,variant:`neutral`,disabled:s,onClick:()=>void d(l===`another_device_active`),children:(0,W.jsx)(o,{children:l===`another_device_active`?`Continue here`:`Reconnect`})})]})]})}var J=36e5,pe=[[1,1,`1 hour`],[4,2,`4 hours`],[12,6,`12 hours`],[24,12,`1 day`],[168,24,`1 week`]],Y=e=>Number.isFinite(e)?Math.max(0,e):0,me=e=>Math.max(Y(e.purge?.count),Y(e.achievements?.counters?.purges)),he=e=>Math.max(Y(e.intro?.capacity),Y(e.intro?.foundryResetCaps?.capacity)),ge=e=>e===!0||Y(e)>0,_e=e=>Object.fromEntries(Object.entries(e.daily?.results??{}).flatMap(([e,t])=>Object.entries(t??{}).filter(([,e])=>e?.won===!0).map(([t])=>[e+`/`+t,!0]))),ve=e=>Object.fromEntries(Object.entries(e.hackathon?.problems??{}).filter(([,e])=>Y(e?.bestPoints)>0).map(([e,t])=>[e,t.bestPoints])),ye=e=>({factoryUnlocked:!!e?.intro?.mainGameUnlocked,streamBits:Y(e?.intro?.bits),streamCapacity:he(e??{}),diskSteps:Y(e?.intro?.unlockedDiskSteps),factoryBits:Y(e?.resources?.base),purgePoints:Y(e?.purge?.points),purges:me(e??{}),reboots:Y(e?.era?.count),kernels:Y(e?.eons?.balance),achievements:Object.values(e?.achievements?.earned??{}).filter(ge).length,challenges:Object.values(e?.challenges?.completed??{}).filter(ge).length,sprints:Object.keys(_e(e??{})).length,problems:Object.keys(ve(e??{})).length}),be=(e,t,n=Date.now(),r=null)=>{let i=(Array.isArray(e)?e:[]).filter(e=>e&&typeof e.key==`string`&&typeof e.version==`string`&&Number.isInteger(e.schemaVersion)&&e.schemaVersion>0&&e.schemaVersion<=t&&Number.isFinite(Date.parse(e.savedAt))),a=(r?.settled?pe.filter(([e])=>e<168):pe).map(([e,t,r])=>{let a=n-e*J;return{id:e,label:r,copy:i.filter(n=>n.key.startsWith(e+`-`)&&Date.parse(n.savedAt)<=a&&Date.parse(n.savedAt)>a-2*t*J).sort((e,t)=>Date.parse(t.savedAt)-Date.parse(e.savedAt))[0]??null}});for(let[e,t]of[[`previous-device`,`Previous device copy`],[`previous-cloud`,`Previous iCloud copy`]]){let n=i.find(t=>t.key===e);n&&a.push({id:e,label:t,copy:n})}return a},xe=H.section`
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
`,Se=H(K)`
  flex-wrap: nowrap;
  gap: .75rem;
  min-height: 44px;
`,X=H.button`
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
`,Ce=H.dl`
  display: grid;
  gap: .3rem;
  margin: 0;
  > div { display: flex; flex-wrap: wrap; gap: .2rem .8rem; justify-content: space-between; }
  dd { margin: 0; }
`,Z=e=>Object.assign(Error(e),{code:e}),we=(e,t)=>Date.parse(t.savedAt)-Date.parse(e.savedAt),Te=e=>e&&typeof e.id==`string`&&typeof e.name==`string`&&typeof e.version==`string`&&Number.isFinite(Date.parse(e.savedAt)),Ee=e=>Number.isFinite(Date.parse(e))?new Date(e).toLocaleString():null,De=e=>{let t=Math.max(0,Math.round((Date.now()-Date.parse(e))/6e4));if(t<1)return`Just now`;let n=t>=1440?[Math.floor(t/1440),`day`]:t>=60?[Math.floor(t/60),`hour`]:[t,`minute`];return new Intl.RelativeTimeFormat(void 0,{numeric:`auto`}).format(-n[0],n[1])},Oe=e=>`${e.id}:${e.snapshotKey??`latest`}:${e.version}`,ke=({savedAt:e})=>(0,W.jsxs)(`small`,{children:[De(e),` · `,(0,W.jsx)(`time`,{dateTime:e,children:Ee(e)})]}),Ae=({state:e})=>{let t=ye(e),n=[[t.factoryUnlocked?`Factory balance`:`Data Stream balance`,I(t.factoryUnlocked?t.factoryBits:t.streamBits)],[`Stream capacity`,I(t.streamCapacity)],[`Achievements`,t.achievements],...t.factoryUnlocked?[[`Purges`,t.purges],[`Purge Points`,D(t.purgePoints)],[`Challenges cleared`,t.challenges]]:[],...t.reboots?[[`Reboots`,t.reboots]]:[],...t.sprints?[[`Sprints won`,t.sprints]]:[],...t.problems?[[`Problems scored`,t.problems]]:[]];return(0,W.jsx)(Ce,{children:n.map(([e,t])=>(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`dt`,{children:e}),(0,W.jsx)(`dd`,{children:t})]},e))})};function je({backend:e,game:t,slotId:n,sync:r}){let i=(0,U.useId)(),a=(0,U.useId)(),o=(0,U.useId)(),[s,c]=(0,U.useState)(!1),[l,u]=(0,U.useState)(!1),[d,f]=(0,U.useState)(null),[p,m]=(0,U.useState)(null),[h,ee]=(0,U.useState)(r.deviceName),te=e=>{e.preventDefault(),A(async e=>{if(!await r.renameDevice(h))throw Z(`storage_error`);e()&&m(`Device name saved.`)})},[g,_]=(0,U.useState)(null),[v,y]=(0,U.useState)(null),[b,x]=(0,U.useState)(null),[S,C]=(0,U.useState)(()=>k(n)),[re,w]=(0,U.useState)(!1),T=(0,U.useRef)(0),E=(0,U.useRef)(!1),D=(0,U.useRef)(null),ie=t.savesMeta?.slots?.find(e=>e.id===n)?.name??`Game ${Number(n)+1}`;(0,U.useEffect)(()=>()=>{T.current+=1},[]);let A=async e=>{if(E.current)return;E.current=!0;let t=++T.current,r=()=>T.current===t&&N()===n;u(!0),f(null),m(null);try{await e(r)}catch(e){if(!r())return;f(V(e?.code??`server_error`)),[`backup_changed`,`account_changed`,`save_changed`].includes(e?.code)&&(y(null),_(null),x(null))}finally{E.current=!1,T.current===t&&u(!1)}},j=()=>A(async t=>{y(null),x(null),_(null),c(!0);let r=await e.deviceList({slotId:n});if(t()){if(typeof r?.accountToken!=`string`||!Array.isArray(r.entries))throw Z(`invalid_backup`);_({...r,entries:r.entries.filter(Te).sort(we)})}}),P=async t=>{if(t.id===`local-prior`){let e=k(n);if(e?.savedAt!==t.savedAt||e?.payload!==t.payload)throw Z(`save_changed`);return e.payload}if(t.schemaVersion>3)throw Z(`incompatible_backup`);let r=await e.deviceRead({slotId:n,accountToken:t.accountToken,sourceId:t.id,version:t.version,...t.snapshotKey?{snapshotKey:t.snapshotKey}:{}});if(typeof r?.payload!=`string`)throw Z(`invalid_backup`);return r.payload},F=e=>A(async t=>{y(null);let n={...e,accountToken:g?.accountToken},r=await P(n);if(!t())return;let i=O(r);if(!i.ok)throw Z(i.reason);y({...n,state:i.state})}),I=t=>A(async r=>{y(null),x(null);let i=g?.accountToken,a=await e.deviceHistory({slotId:n,accountToken:i,sourceId:t.id});if(!r())return;let o=be((Array.isArray(a?.entries)?a.entries:[]).filter(Te).map(e=>({...e,key:e.snapshotKey})),3);x({id:t.id,name:t.name,options:o})}),L=()=>A(async e=>{let i=v;if(!i)return;let a=t.prepareICloudRestore();if(!a)throw Z(`save_changed`);let o=await P(i);if(!e())return;let s=a(o,!0);if(!s?.ok)throw Z(s?.reason??`storage_error`);C(k(n)),y(null),m(`Replaced progress in ${ie}. The previous local save is in Snapshots.`),D.current?.isConnected&&D.current.focus(),r.afterCopy(i.id===g?.localId&&!i.snapshotKey?{accountToken:i.accountToken,version:i.version}:null)}),R=()=>{E.current||y(null)},z=e=>(0,W.jsx)(`li`,{children:(0,W.jsxs)(`section`,{"aria-label":e.name,children:[(0,W.jsx)(`h4`,{children:e.name}),(0,W.jsxs)(X,{"aria-label":`Review latest backup: ${e.name}`,disabled:l,onClick:()=>F(e),children:[`Latest backup `,(0,W.jsx)(ke,{savedAt:e.savedAt})]}),(0,W.jsxs)(X,{disabled:l,onClick:()=>I(e),children:[`View timed snapshots: `,e.name]}),b?.id===e.id&&(0,W.jsxs)(`section`,{"aria-label":`Timed snapshots: ${b.name}`,children:[(0,W.jsx)(`h4`,{children:`Timed snapshots`}),(0,W.jsx)(`ul`,{children:b.options.map(({id:e,label:t,copy:n})=>(0,W.jsx)(`li`,{children:(0,W.jsxs)(X,{disabled:l||!n,onClick:()=>F({...n,name:b.name}),children:[t,` `,n?(0,W.jsx)(ke,{savedAt:n.savedAt}):(0,W.jsx)(`small`,{children:`No saved snapshot`})]})},e))})]})]})},Oe(e)),B=g?.entries??[];return(0,W.jsxs)(xe,{"aria-label":`iCloud Backup`,children:[(0,W.jsx)(Se,{children:(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`p`,{id:i,children:`iCloud Backup`}),(0,W.jsx)(q,{id:a,children:r.busy?`Checking iCloud…`:M(r.status)}),Ee(r.savedAt)?(0,W.jsxs)(`small`,{children:[`Last backup: `,Ee(r.savedAt)]}):null]})}),r.status===`backup_changed`&&(0,W.jsxs)(X,{disabled:l||r.busy,onClick:()=>w(!0),children:[`Back up this progress instead `,(0,W.jsx)(`small`,{children:`Replaces this device’s latest iCloud backup. Other devices don’t change.`})]}),(0,W.jsxs)(X,{ref:D,"aria-expanded":s,"aria-controls":o,disabled:l,onClick:()=>{s?(c(!1),y(null),x(null),f(null)):j()},children:[`Snapshots `,(0,W.jsx)(`small`,{children:`Restore a save from another device, or review this device’s backups.`})]}),s&&(0,W.jsxs)(`section`,{id:o,"aria-label":`Snapshots`,"aria-busy":l,children:[(0,W.jsxs)(`p`,{children:[`Showing backups for `,ie,` (slot `,Number(n)+1,`).`]}),(0,W.jsx)(X,{disabled:l,onClick:j,children:`Refresh iCloud backups`}),(0,W.jsx)(`h3`,{children:`This device`}),(0,W.jsxs)(`form`,{onSubmit:te,children:[(0,W.jsxs)(`label`,{children:[`Device name `,(0,W.jsx)(`input`,{value:h??``,maxLength:40,onChange:e=>ee(e.target.value),placeholder:`Use Apple device type`})]}),(0,W.jsx)(X,{type:`submit`,disabled:l||(h??``).trim()===(r.deviceName??``),children:`Save device name`})]}),(0,W.jsxs)(`ul`,{children:[B.filter(e=>e.id===g?.localId).map(z),S&&(0,W.jsx)(`li`,{children:(0,W.jsxs)(X,{disabled:l,onClick:()=>F({...S,id:`local-prior`,name:`Before last replacement`}),children:[`Before last replacement `,(0,W.jsx)(ke,{savedAt:S.savedAt})]})})]}),(0,W.jsx)(`h3`,{children:`Other devices`}),(0,W.jsx)(`ul`,{children:B.filter(e=>e.id!==g?.localId).map(z)}),g&&!B.some(e=>e.id!==g.localId)&&(0,W.jsx)(`p`,{children:`No other device backups yet.`})]}),(0,W.jsx)(ne,{open:!!v,title:v?`Review ${v.name}`:`Review snapshot`,confirmLabel:`Replace progress on this device`,confirmVariant:`danger`,confirmDisabled:l,cancelDisabled:l,trackCancellation:!1,onConfirm:L,onCancel:R,children:v&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(ke,{savedAt:v.savedAt}),(0,W.jsx)(Ae,{state:v.state}),(0,W.jsxs)(`p`,{children:[`Replacing progress overwrites `,ie,` on this device only. The source does not change. A copy of your current progress is kept on this device.`]}),d&&(0,W.jsx)(q,{role:`alert`,children:d})]})}),(0,W.jsx)(ne,{open:re,title:`Back up this progress instead?`,confirmLabel:`Replace this device’s backup`,confirmVariant:`danger`,confirmDisabled:r.busy,cancelDisabled:r.busy,trackCancellation:!1,onConfirm:async()=>{await r.backUpThisProgress()&&w(!1)},onCancel:()=>w(!1),children:(0,W.jsx)(`p`,{children:`The iCloud backup from this device will be replaced with the progress on this device now. Backups from other devices don’t change, and this device’s timed snapshots stay in Snapshots.`})}),l&&(0,W.jsx)(q,{role:`status`,children:`Checking iCloud…`}),d&&!v&&(0,W.jsx)(q,{role:`alert`,children:d}),p&&(0,W.jsx)(q,{role:`status`,children:p})]})}var Me=H.textarea`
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
`,Ne={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`,purchase_required:`Lab Access is required to restore a backup.`},Pe=({game:e})=>{let[t,n]=(0,U.useState)(``),[r,i]=(0,U.useState)(null);return(0,W.jsxs)(G,{"aria-label":`back up progress section`,children:[(0,W.jsx)(`h2`,{children:`Back up progress`}),(0,W.jsx)(`p`,{children:`Keep a copy of your main game's progress. A file or pasted backup can only be opened in Sandbox with Lab Access.`}),(0,W.jsxs)(K,{children:[(0,W.jsx)(y,{onClick:async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},type:`button`,children:(0,W.jsx)(o,{children:`Copy backup`})}),(0,W.jsx)(y,{onClick:()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},type:`button`,children:(0,W.jsx)(o,{children:`Download file`})})]}),t&&(0,W.jsx)(Me,{"aria-label":`backup contents`,readOnly:!0,value:t}),r&&(0,W.jsx)(q,{$error:r.error,role:`status`,children:r.text})]})},Fe=({restoreBackup:e,unlocked:t})=>{let[n,r]=(0,U.useState)(``),[i,a]=(0,U.useState)(null),[s,c]=(0,U.useState)(!1),l=(0,U.useRef)(null),u=async t=>{if(!t.trim())return a({error:!0,text:`Paste a backup or choose a file first.`});if(window.confirm(`Replace your Sandbox progress with this backup? Your main game will not change.`)){c(!0);try{let n=await e(t);a(n.ok?{text:`Backup restored in Sandbox.`}:{error:!0,text:Ne[n.reason]??`Could not restore the backup in Sandbox.`}),n.ok&&r(``)}finally{c(!1)}}};return(0,W.jsxs)(G,{"aria-label":`sandbox tools section`,children:[(0,W.jsx)(`h2`,{children:`Restore backup`}),(0,W.jsx)(`p`,{children:`Restore from a file or pasted backup. This replaces Sandbox progress, not your main game.`}),t?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Me,{"aria-label":`backup contents`,disabled:s,onChange:e=>r(e.target.value),placeholder:`Paste a backup`,value:n}),(0,W.jsxs)(K,{children:[(0,W.jsx)(y,{disabled:s,onClick:()=>l.current?.click(),type:`button`,children:(0,W.jsx)(o,{children:`Choose file…`})}),(0,W.jsx)(y,{disabled:s||!n.trim(),onClick:()=>u(n),type:`button`,variant:`primary`,children:(0,W.jsx)(o,{children:`Restore backup`})}),(0,W.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,disabled:s,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,t){c(!0),a(null);try{r(await t.text())}catch{a({error:!0,text:`Could not open this file.`})}finally{c(!1)}}},ref:l,type:`file`})]}),i&&(0,W.jsx)(q,{$error:i.error,role:`status`,children:i.text})]}):(0,W.jsx)(`p`,{children:`Lab Access is included with Supporter. Exit Sandbox and open Settings → Purchases → Supporter to unlock it.`})]})},Ie=H.div`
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
`,Le=({onTermsSkimmed:e,service:t=_()})=>{let[n,r]=(0,U.useState)(!1),[i,a]=(0,U.useState)(!1),[s,c]=(0,U.useState)(!1);(0,U.useEffect)(()=>{if(!t.adsAvailable)return;let e=!0;return t.adPrivacyOptionsRequired().then(t=>{e&&r(t)}),()=>{e=!1}},[t]);let l=async()=>{a(!0),c(!1);try{let e=await t.showAdPrivacyOptions();r(await t.adPrivacyOptionsRequired()),c(!e.ok)}catch{c(!0)}finally{a(!1)}},d=(0,U.useRef)(null),f=(0,U.useRef)(!1),p=(0,U.useRef)(e);return p.current=e,(0,U.useEffect)(()=>{let e=()=>{d.current!==null&&(document.visibilityState===`hidden`?f.current=!0:(f.current&&Date.now()-d.current<=3e3&&p.current?.(),d.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,W.jsxs)(G,{"aria-label":`legal section`,children:[(0,W.jsx)(`h2`,{children:`Legal`}),(0,W.jsxs)(Ie,{children:[(0,W.jsx)(`a`,{href:u,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,W.jsx)(`a`,{href:C,onClick:()=>{d.current=Date.now(),f.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]}),n&&(0,W.jsx)(y,{disabled:i,onClick:l,type:`button`,variant:`neutral`,children:(0,W.jsx)(o,{children:`Ad privacy options`})}),s&&(0,W.jsx)(q,{role:`status`,$error:!0,children:`Ad privacy options couldn’t open. Try again.`})]})},Re=H(y)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,ze=H.span`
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
`,Be=({kind:e,price:t,service:n=_(),onRestored:r})=>{let[i,a]=(0,U.useState)(!1),[s,c]=(0,U.useState)(null);if(!n.iapAvailable)return null;let l=e===`restore`,u=e===`sponsor`?`sponsorTip`:`supportTip`,d=l?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,f=async()=>{a(!0),c(null);try{let e=await(l?n.restore():n.purchase(u));if(e.ok){l&&r?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack||e.entitlements?.themeBundle||e.entitlements?.themes?.length);c({text:l?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||c({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{c({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{a(!1)}};return l?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(K,{children:(0,W.jsx)(y,{disabled:i,onClick:f,type:`button`,variant:`ghost`,children:(0,W.jsx)(o,{children:i?`Restoring…`:d})})}),s&&(0,W.jsx)(q,{$error:s.error,role:`status`,children:s.text})]}):(0,W.jsxs)(`div`,{children:[(0,W.jsx)(Re,{disabled:i,onClick:f,type:`button`,variant:`neutral`,children:i?`Opening Store…`:(0,W.jsxs)(ze,{children:[d,t&&(0,W.jsx)(`small`,{children:t})]})}),s&&(0,W.jsx)(q,{$error:s.error,role:`status`,children:s.text})]})},Ve=({service:e})=>{let[t]=(0,U.useState)(_),n=e??t,[r,i]=(0,U.useState)(null),[a,o]=(0,U.useState)(!1),[s,c]=(0,U.useState)(!1);return(0,U.useEffect)(()=>{let e=!0,t=0,r=async()=>{let r=++t;try{let a=await n.getRemoveAdsOffer(),o=a===`available`?await n.getPrices([`removeAds`]):{};e&&r===t&&i({availability:a,price:o.removeAds})}catch{e&&r===t&&i(null)}},a=n.subscribeEntitlements?.(()=>{r()});return r(),()=>{e=!1,a?.()}},[n]),r?.availability===`owned`?(0,W.jsx)(q,{children:`Ad-free rewards unlocked.`}):r?.availability!==`available`||!r.price?null:(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`p`,{children:`Claim optional rewarded bonuses without watching videos.`}),(0,W.jsx)(Re,{disabled:a,onClick:async()=>{o(!0),c(!1);try{let e=await n.purchase(`removeAds`);e.ok&&e.entitlements?.removeAds?i({availability:`owned`}):e.cancelled||c(!0)}catch{c(!0)}finally{o(!1)}},type:`button`,variant:`neutral`,children:a?`Opening Store…`:(0,W.jsxs)(ze,{children:[`Remove ads `,(0,W.jsx)(`small`,{children:r.price})]})}),s&&(0,W.jsx)(q,{$error:!0,role:`status`,children:`Couldn’t complete the purchase. Please try again.`})]})},He=H.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,Ue=H.span`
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
`,We=H.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,Ge=H.small`
  display: block;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,Ke=H.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,qe=H.div`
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
`,Je=H.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,Ye=H.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,Xe=({service:e=_(),version:t=c})=>{let[n,r]=(0,U.useState)([]),[i,a]=(0,U.useState)(!1);return(0,U.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0,n=0,i=()=>{let i=++n;e.getSupportOffers().then(e=>{t&&i===n&&r(e)}).catch(()=>{})},a=e.subscribeEntitlements(i);return i(),()=>{t=!1,a()}},[e]),(0,W.jsxs)(G,{"aria-label":`about section`,children:[(0,W.jsx)(`h2`,{children:`About`}),(0,W.jsxs)(He,{children:[(0,W.jsx)(Ue,{"aria-hidden":`true`,children:`10`}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(We,{children:`TENS`}),(0,W.jsx)(Ge,{children:`The Exponential Number Sequence`}),(0,W.jsxs)(Ge,{children:[`Made by Mohan Pednekar · Version `,t]})]})]}),(0,W.jsxs)(Ke,{children:[(0,W.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,W.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,W.jsxs)(qe,{children:[(0,W.jsx)(`button`,{type:`button`,onClick:()=>a(!0),children:`What’s new`}),(0,W.jsx)(`a`,{href:b,target:`_blank`,rel:`noopener noreferrer`,children:`TENS Website`}),(0,W.jsx)(`a`,{href:`${b}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`}),(0,W.jsx)(`a`,{href:`https://www.mohanpednekar.com/community/`,target:`_blank`,rel:`noopener noreferrer`,children:`Player community`})]}),n.length>0&&(0,W.jsxs)(Je,{"aria-label":`Support TENS`,role:`group`,children:[(0,W.jsx)(`h3`,{children:`Support TENS`}),(0,W.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,W.jsx)(Ye,{children:n.map(({key:t,price:n})=>(0,W.jsx)(Be,{kind:t===`sponsorTip`?`sponsor`:`fund`,price:n,service:e},t))})]}),i&&(0,W.jsx)(A,{version:t,initialView:`full`,onClose:()=>a(!1)})]})},Ze=()=>null,Qe=[{id:`default`,name:`Trailer bars`,image:`data:image/png;base64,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`},{id:`powerOfTen`,name:`10ⁿ`,detail:`10 to the power of n`,image:`data:image/png;base64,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`}],$e=e=>Qe.find(t=>t.id===e)?.name??`Custom`,et=H.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
`,tt=H(y)`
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
`;function nt(){let[e]=(0,U.useState)(Ze),[t,n]=(0,U.useState)(null),[r,i]=(0,U.useState)(!1),[a,o]=(0,U.useState)(``),s=(0,U.useRef)(0),c=(0,U.useRef)(!1),l=(0,U.useCallback)(async()=>{if(!e||c.current)return;let t=++s.current;try{let r=await e.read();t===s.current&&n(r)}catch{}},[e]);return(0,U.useEffect)(()=>{if(!e)return;l();let t=()=>{document.visibilityState===`visible`&&l()};return document.addEventListener(`visibilitychange`,t),()=>{s.current+=1,document.removeEventListener(`visibilitychange`,t)}},[e,l]),t?.supported?{selected:t.selected,label:$e(t.selected),changing:r,error:a,select:async r=>{if(!e||!t?.supported||c.current||t.selected===r)return;let a=++s.current;c.current=!0,i(!0),o(``);try{let t=await e.select(r);if(a!==s.current)return;n(t),t.selected!==r&&o(`The device did not switch icons. Try again.`)}catch{if(a!==s.current)return;o(`Could not change the app icon. Try again.`);try{let t=await e.read();a===s.current&&n(t)}catch{}}finally{c.current=!1,a===s.current&&i(!1)}},refresh:l}:null}function rt({setting:e}){return(0,W.jsxs)(G,{"aria-label":`App icon choices`,children:[(0,W.jsx)(`h2`,{children:`App Icon`}),(0,W.jsx)(et,{role:`group`,"aria-label":`Home Screen icon`,children:Qe.map(({id:t,name:n,detail:r,image:i})=>(0,W.jsxs)(tt,{"aria-label":r??n,"aria-pressed":e.selected===t,disabled:e.changing,onClick:()=>void e.select(t),type:`button`,variant:e.selected===t?`primary`:`neutral`,children:[(0,W.jsx)(`img`,{alt:``,src:i}),(0,W.jsx)(`span`,{children:n}),t==="default"&&(0,W.jsx)(`small`,{children:`Default`})]},t))}),e.changing&&(0,W.jsx)(q,{role:`status`,children:`Waiting for your device…`}),e.error&&(0,W.jsx)(q,{role:`alert`,children:e.error})]})}var it=Object.freeze([...x.map(l),`themeBundle`]),at=(e,t=_())=>{let[n,r]=(0,U.useState)({});return(0,U.useEffect)(()=>{if(!e)return;let n=!0;return Promise.resolve(t.getPrices?.(it)).then(e=>{n&&r(e??{})}).catch(()=>{}),()=>{n=!1}},[e,t]),n},ot=H.div`
  border: 1px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`,st=`The store could not complete that. Please try again.`,ct=`All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.`,lt=e=>e?`All themes · ${e}`:`All themes · price unavailable`,ut=(e,t)=>{let[n,r]=(0,U.useState)(!1),[i,a]=(0,U.useState)(null);return{busy:n,status:i,setStatus:a,run:async n=>{r(!0),a(null);try{let r=await n();r.ok&&t(r.entitlements)?e?.():r.ok?a({error:!1,text:`No purchase of this was found.`}):r.cancelled||a({error:!0,text:st})}catch{a({error:!0,text:st})}finally{r(!1)}}}},dt=({style:e,prices:t={},onBought:n,onStop:r,service:i=_()})=>{let{busy:a,status:s,setStatus:c,run:u}=ut(()=>n?.(e),t=>!!(t?.themeBundle||t?.themes?.includes(e))),{label:d}=R[e],f=t[l(e)];return(0,U.useEffect)(()=>{c(null)},[e,c]),(0,W.jsxs)(ot,{"aria-label":`theme shop`,children:[(0,W.jsxs)(q,{children:[`Previewing `,d,`. Buy it to keep it, or get every style with All themes.`]}),(0,W.jsxs)(K,{children:[(0,W.jsx)(y,{"aria-label":`buy ${d} style`,disabled:a||!f,onClick:()=>{f&&u(()=>i.purchase(l(e)))},type:`button`,variant:`primary`,children:(0,W.jsx)(o,{children:f?`Buy ${d} · ${f}`:`${d} · price unavailable`})}),(0,W.jsx)(y,{"aria-label":`buy all themes`,disabled:a||!t.themeBundle,onClick:()=>{t.themeBundle&&u(()=>i.purchase(`themeBundle`))},type:`button`,variant:`neutral`,children:(0,W.jsx)(o,{children:lt(t.themeBundle)})})]}),(0,W.jsxs)(K,{children:[(0,W.jsx)(y,{"aria-label":`restore purchases`,disabled:a,onClick:()=>u(()=>i.restore()),type:`button`,variant:`ghost`,children:(0,W.jsx)(o,{children:`Restore purchases`})}),(0,W.jsx)(y,{"aria-label":`stop preview`,disabled:a,onClick:()=>r?.(),type:`button`,variant:`ghost`,children:(0,W.jsx)(o,{children:`Stop preview`})})]}),(0,W.jsx)(q,{children:ct}),s&&(0,W.jsx)(q,{$error:s.error,role:`status`,children:s.text})]})},ft=({price:e,service:t=_()})=>{let n=e=>!!e?.themeBundle,[r,i]=(0,U.useState)(!1),{busy:a,status:s,run:c}=ut(()=>i(!0),n);return r?(0,W.jsx)(q,{role:`status`,children:`Every style is yours, and ads are gone. Thank you!`}):(0,W.jsxs)(ot,{"aria-label":`all themes`,children:[(0,W.jsx)(K,{children:(0,W.jsx)(y,{"aria-label":`buy all themes`,disabled:a||!e,onClick:()=>{e&&c(()=>t.purchase(`themeBundle`))},type:`button`,variant:`primary`,children:(0,W.jsx)(o,{children:lt(e)})})}),(0,W.jsx)(q,{children:ct}),s&&(0,W.jsx)(q,{$error:s.error,role:`status`,children:s.text})]})},pt=H.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,mt=H(K)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,ht=H.div`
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
`;H.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,H.li`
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
`,H.svg`
  display: block;
  height: 64px;
  width: 100%;
`,H.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`;var gt=H.div`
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
`,_t=H.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,vt=H.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,yt=H.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,bt=H.button`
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
`,xt=H.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,St=H.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,Ct=H.span`
  font-size: 0.85rem;
  font-weight: 600;
`,wt=H.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,Tt=H.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,Et=H.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
`,Dt=Object.freeze({}),Ot=()=>!1,kt=f.map(e=>({...e,styles:e.styles.filter(e=>z(e))})).filter(e=>e.styles.length>0),At=(0,U.memo)(({value:e,previewing:t=null,isLocked:n=Ot,prices:r=Dt,onChange:i,onPreview:a})=>{let o=v();return(0,W.jsx)(vt,{role:`group`,"aria-label":`theme style`,children:kt.map(s=>(0,W.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${s.id}`,children:[(0,W.jsx)(yt,{id:`style-section-${s.id}`,children:s.label}),(0,W.jsx)(_t,{children:s.styles.map(s=>{let c=re[`${s}:${o?.mode}`]??w(o?.mode,s),{label:l,description:u}=R[s],d=n(s),f=(t??e)===s;return(0,W.jsxs)(bt,{$preview:c,$selected:f,"aria-label":d?`preview ${l} style (locked)`:`use ${l} style`,"aria-pressed":f,onClick:()=>d?a?.(s):i?.(s),type:`button`,children:[(0,W.jsxs)(xt,{"aria-hidden":`true`,$preview:c,children:[(0,W.jsx)(St,{$color:c.color.accent,$glow:!!c.game}),(0,W.jsx)(St,{$color:c.color.good,$width:`1.4rem`}),(0,W.jsx)(St,{$color:c.color.warn})]}),(0,W.jsxs)(Ct,{children:[f&&(0,W.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),l]}),(0,W.jsx)(wt,{$preview:c,children:u}),d&&(0,W.jsxs)(Et,{$preview:c,children:[`🔒 `,r[`theme:${s}`]??`Locked`]})]},s)})})]},s.id))})});At.displayName=`StylePicker`;var jt=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},Mt=H.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,Nt=H.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${h}
`,Q=({label:e,landmark:t=!1,footer:n,children:r})=>U.Children.toArray(r).length===0?null:(0,W.jsxs)(`div`,{role:t?`region`:void 0,"aria-label":t?e:void 0,children:[e&&(0,W.jsx)(Mt,{children:e}),(0,W.jsx)(Nt,{children:r}),n]}),Pt=H.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,Ft=H.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0.45rem 0.2rem 0;
`,It=({cloudAvailable:e,iCloudAvailable:t,iCloudPending:n})=>(0,W.jsx)(Ft,{children:t?`No automatic transfer between web and apps.`:e||n?`No automatic transfer between devices or platforms.`:`Progress stays on this device.`}),Lt=ae`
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
`,Rt=H.button`
  ${Lt}
  cursor: pointer;
  ${e=>e.$selected&&ae`
    background: ${e.theme.color.surfaceSunken};
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,zt=H.div`
  ${Lt}
  flex-wrap: wrap;
  gap: 0.35rem 0.45rem;
`,Bt=H.div`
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
`,Vt=H.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,Ht=H.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow-wrap: anywhere;
`,Ut=H.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow-wrap: anywhere;
  text-align: end;
`,Wt=H.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;

  @media (prefers-reduced-motion: reduce) { transition: none; }
`,Gt=H.div`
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
`,Kt=H(Gt)`
  border-top: 0;
`,qt=H(Gt)`
  ${e=>e.$panel&&ae`
    border-top: 0;
    padding: 0.75rem 0.85rem 0.9rem;
  `}
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>i?(0,W.jsx)(Pt,{children:(0,W.jsxs)(zt,{$danger:r,children:[(0,W.jsx)(Vt,{"aria-hidden":`true`,children:e}),(0,W.jsx)(Ht,{children:t}),i]})}):(0,W.jsx)(Jt,{danger:r,icon:e,label:t,onOpen:a,value:n,children:o}),Jt=({icon:e,label:t,value:n,danger:r,onOpen:i,children:a})=>{let{open:o,wide:s,toggle:c,render:l,controls:u}=L(t,{title:t}),d=(0,U.useId)(),f=n!=null&&n!==``;return(0,W.jsxs)(Pt,{children:[(0,W.jsxs)(Rt,{$danger:r,$selected:s&&o,"aria-controls":u,"aria-expanded":o,"aria-describedby":f?d:void 0,"aria-label":`${t} settings`,onClick:e=>{o||i?.(),c(e)},type:`button`,children:[(0,W.jsx)(Vt,{"aria-hidden":`true`,children:e}),(0,W.jsx)(Ht,{children:t}),f&&(0,W.jsx)(Ut,{id:d,children:n}),(0,W.jsx)(Wt,{$open:o&&!s,"aria-hidden":`true`,children:`›`})]}),l((0,W.jsx)(qt,{$panel:s,children:a}))]})},Yt=(0,U.memo)(function(){let[e,t]=(0,U.useState)(()=>g(ee(new Date)));return(0,U.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(g(ee(r)));let i=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,i.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,W.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,W.jsxs)(G,{"aria-label":`today’s thought`,children:[(0,W.jsx)(`h2`,{children:`Thought for the day`}),(0,W.jsx)(`p`,{children:e})]})}):null}),Xt=({onlineAccount:e=null,iCloudSync:n,achievementGestures:i,onAchievementGestureChange:c,achievementNotificationSeconds:l,onAchievementNotificationSecondsChange:u,game:f,gameHaptics:h,onReset:ee,onResetByteFoundry:g,onRestartPurge:v,onSandboxOpened:ne,navSide:b=`left`,onNavSideChange:x,navigationStyle:S=`classic`,liquidGlassSupported:C=!1,onNavigationStyleChange:re,themePreference:w=`system`,onThemePreferenceChange:D,themeStyle:O=m,onThemeStyleChange:k,themeEntitlements:A=null,themePreview:M=null,onThemePreviewChange:N,themesForSale:P=F,tabletSinglePage:I=!1})=>{let L=n?.backend??null,B=d(f.state),V=!!f.sandboxActive,[ae,H]=(0,U.useState)(``),[oe,se]=(0,U.useState)(null),[le,ue]=(0,U.useState)(!1),q=nt(),de=(0,U.useCallback)(e=>!E(e,A,P),[A,P]),J=at(P&&!!k),pe=!z(O)||de(O)?m:O,Y=!!(M&&z(M)&&de(M));(0,U.useEffect)(()=>()=>N?.(null),[N]),a(f.state,{kind:`googolReached`}),a(f.state,{kind:`storageUnlocked`});let me=f.state.prestigeMuseum??{history:[],pinnedIds:[]},he=new Set(me.pinnedIds??[]),ge=me.history??[];ge.filter(e=>he.has(e.id)),ge.slice(0,1);let _e=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&f.renameSaveSlot(e.id,t)},ve=e=>{B&&e.isActive||window.confirm(ie(e))&&f.clearSlot(e.id)?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. The slot was not cleared.`)},[ye,be]=(0,U.useState)(0),xe=!!_().iapAvailable;return jt(f.opsSamples??[],`money`),jt(f.opsSamples??[],`prestigePoints`),(0,W.jsx)(p,{enabled:I,label:`Settings`,placeholder:`Pick a setting to see it here.`,children:(0,W.jsxs)(pt,{children:[(0,W.jsx)(T,{title:`Settings`}),f.onlineAuthoritative&&!V&&(0,W.jsx)(Q,{label:`Saved Progress`,children:(0,W.jsx)($,{icon:`💾`,label:`Game slots`,children:(0,W.jsx)(fe,{account:e,slotId:f.savesMeta?.activeSlotId})})}),!f.onlineAuthoritative&&(0,W.jsxs)(Q,{label:`Saved Progress`,footer:!V&&(0,W.jsx)(It,{cloudAvailable:!1,iCloudAvailable:!!L,iCloudPending:!!(n&&n.backend===void 0)}),children:[!V&&(0,W.jsx)($,{icon:`💾`,label:`Game slots`,value:f.saveSlots?.find(e=>e.isActive)?.name,children:(0,W.jsxs)(G,{"aria-label":`game slots section`,children:[(0,W.jsx)(`h2`,{children:`Game slots`}),(0,W.jsx)(`p`,{children:`Your current game on this device. Clear erases only this game.`}),!1,(f.saveSlots??[]).filter(e=>e.isActive).map(e=>(0,W.jsxs)(mt,{$active:e.isActive,children:[(0,W.jsxs)(ht,{children:[(0,W.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,W.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:`Locked`})]}),e.unlocked&&(0,W.jsxs)(K,{children:[!e.isActive&&(0,W.jsx)(y,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>f.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,W.jsx)(o,{children:`Play`})}),(0,W.jsx)(y,{"aria-label":`rename ${e.name}`,onClick:()=>_e(e),type:`button`,variant:`neutral`,children:(0,W.jsx)(o,{children:`Rename`})}),(0,W.jsx)(y,{"aria-label":`clear ${e.name}`,disabled:B&&e.isActive,onClick:()=>ve(e),title:B&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,W.jsx)(o,{children:`Clear…`})})]})]},e.id))]})}),!1,L&&!V&&(0,W.jsx)($,{icon:`☁`,label:`iCloud backup`,children:(0,W.jsx)(je,{backend:L,game:f,sync:n,slotId:f.savesMeta?.activeSlotId??`0`})},f.savesMeta?.activeSlotId),!V&&(0,W.jsx)($,{icon:`🗄`,label:`Back up progress`,children:(0,W.jsx)(Pe,{game:f})})]}),(0,W.jsxs)(Q,{label:`Display`,children:[(0,W.jsx)($,{icon:`🎨`,inline:(0,W.jsx)(gt,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,W.jsx)(y,{"aria-label":`use ${e} theme`,"aria-pressed":w===e,onClick:()=>D?.(e),type:`button`,variant:w===e?`primary`:`neutral`,children:(0,W.jsx)(o,{children:t})},e))}),label:`Theme`}),k&&(0,W.jsx)($,{icon:`✦`,label:`Style`,value:R[pe]?.label??R.tens.label,children:(0,W.jsxs)(G,{"aria-label":`style settings`,children:[(0,W.jsx)(j,{as:`h2`,children:`Style`}),(0,W.jsx)(At,{value:pe,previewing:M,isLocked:de,prices:J,onChange:k,onPreview:N}),Y&&(0,W.jsx)(dt,{style:M,prices:J,onBought:k,onStop:()=>N?.(null)}),P&&!Y&&A&&!A.themeBundle&&(0,W.jsx)(ft,{price:J.themeBundle}),(0,W.jsxs)(Tt,{children:[`Each style has a light and a dark version, picked by Theme above.`,P&&(A?.themeBundle?` All themes is yours, so every style is unlocked.`:` Tap a locked style to try it on.`)]})]})}),q&&(0,W.jsx)($,{icon:`◈`,label:`App Icon`,value:q.label,onOpen:q.refresh,children:(0,W.jsx)(rt,{setting:q})}),re&&(0,W.jsx)($,{icon:`◫`,label:`Navigation style`,value:S===`liquidGlass`?`Liquid Glass`:`Classic`,children:(0,W.jsxs)(G,{"aria-label":`navigation style settings`,children:[(0,W.jsx)(j,{as:`h2`,children:`Navigation style`}),(0,W.jsx)(gt,{role:`group`,"aria-label":`navigation style`,children:r.map(e=>(0,W.jsx)(y,{type:`button`,"aria-pressed":S===e,disabled:e===`liquidGlass`&&!C,variant:S===e?`primary`:`neutral`,onClick:()=>re(e),children:(0,W.jsx)(o,{children:e===`classic`?`Classic`:`Liquid Glass`})},e))}),!C&&(0,W.jsx)(Tt,{children:`Liquid Glass requires a supported iOS 26+ app.`}),C&&S===`liquidGlass`&&(0,W.jsx)(Tt,{children:`Liquid Glass appears on game pages.`})]})}),x&&(0,W.jsx)($,{icon:`◫`,label:`Navigation side`,inline:(0,W.jsx)(gt,{role:`group`,"aria-label":`navigation side`,children:s.map(e=>(0,W.jsx)(y,{"aria-label":`Navigation on the ${e}`,"aria-pressed":b===e,onClick:()=>x(e),type:`button`,variant:b===e?`primary`:`neutral`,children:(0,W.jsx)(o,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,W.jsxs)(Q,{label:`Feedback`,children:[h?.supported&&(0,W.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,W.jsxs)(G,{"aria-label":`haptic feedback`,children:[(0,W.jsx)(`h2`,{children:`Haptics`}),(0,W.jsxs)(Bt,{children:[(0,W.jsx)(`span`,{children:`Taps`}),(0,W.jsx)(t,{type:`button`,$on:h.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":h.taps,onClick:()=>h.change(`taps`,!h.taps)})]}),(0,W.jsxs)(Bt,{children:[(0,W.jsx)(`span`,{children:`Game events`}),(0,W.jsx)(t,{type:`button`,$on:h.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":h.events,onClick:()=>h.change(`events`,!h.events)})]})]})}),te.enabled&&u&&(0,W.jsx)($,{icon:`🏆`,label:`Achievement notifications`,value:`${l} s`,children:(0,W.jsxs)(G,{"aria-label":`achievement notification settings`,children:[(0,W.jsx)(`h2`,{children:`Achievement notifications`}),(0,W.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,W.jsx)(ce,{seconds:l,onCommit:u}),c&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(Bt,{children:[(0,W.jsx)(`span`,{children:`Swipe to dismiss`}),(0,W.jsx)(t,{type:`button`,$on:i.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":i.swipeDismiss,onClick:()=>c(`swipeDismiss`,!i.swipeDismiss)})]}),(0,W.jsxs)(Bt,{children:[(0,W.jsx)(`span`,{children:`Tap to expand`}),(0,W.jsx)(t,{type:`button`,$on:i.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":i.tapExpand,onClick:()=>c(`tapExpand`,!i.tapExpand)})]})]})]})})]}),(0,W.jsxs)(Q,{label:`Game Tools`,children:[V&&(0,W.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,W.jsx)(Fe,{restoreBackup:f.restoreSandboxBackup,unlocked:f.onlineSandboxAvailable||!1})}),!1,!1,!1]}),!f.onlineAuthoritative&&(0,W.jsxs)(Q,{label:`Purchases`,landmark:!0,children:[!1,!1,xe&&(0,W.jsx)(Pt,{children:(0,W.jsxs)(Kt,{children:[(0,W.jsx)(Ve,{}),(0,W.jsx)(Be,{kind:`restore`,onRestored:()=>be(e=>e+1)})]})})]}),(0,W.jsxs)(Q,{label:`About`,children:[(0,W.jsx)($,{icon:`ℹ`,label:`About TENS`,children:(0,W.jsx)(Xe,{})}),(0,W.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,W.jsx)(Le,{onTermsSkimmed:()=>f.actions.recordEasterEgg?.(`termsSkimmed`)})}),(0,W.jsx)(Yt,{})]}),(0,W.jsx)(Q,{children:(0,W.jsx)($,{danger:!0,icon:`⚠`,label:V?`Reset Sandbox…`:`Reset & erase…`,children:(0,W.jsxs)(G,{"aria-label":`danger zone`,children:[(0,W.jsx)(`h2`,{children:V?`Reset Sandbox`:`Reset & erase`}),(0,W.jsx)(`p`,{children:V?`Reset Sandbox progress and start from the Byte Foundry.`:f.onlineAuthoritative?`Erase the current online game on all devices. Your other game slots and account attempts stay.`:(0,W.jsxs)(W.Fragment,{children:[`Erase progress in “`,f.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,W.jsxs)(y,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:B,onClick:ee,title:B?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,W.jsxs)(o,{children:[`↺ `,V?`Reset Sandbox…`:`Reset current game…`]}),(0,W.jsx)(j,{id:`settings-reset-description`,children:V?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),f.state.intro?.mainGameUnlocked&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,W.jsx)(y,{"aria-label":`Restart current Purge`,disabled:B,onClick:v,title:B?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,W.jsx)(o,{children:`↺ Restart current Purge…`})})]}),(0,W.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,W.jsxs)(y,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:B,onClick:g,title:B?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,W.jsx)(o,{children:`↺ Reformat Byte Foundry…`}),(0,W.jsx)(j,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!1]})})})]})})};export{It as ProgressPortabilityNote,At as StylePicker,Xt as default};