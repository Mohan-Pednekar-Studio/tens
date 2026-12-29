import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{At as t,Ct as n,Dt as r,Et as i,G as a,Hi as o,J as s,K as c,Mt as l,Nt as u,Or as d,Ot as f,St as p,Ti as m,Tt as h,U as g,W as _,Wi as ee,Z as v,_t as y,bi as b,bt as te,c as x,ha as S,ia as C,jt as w,kt as T,oi as E,s as ne,vt as D,wt as re,xt as ie,ya as O,yt as ae}from"./index-D2n1vvKz.js";import{n as k}from"./ChallengesPage-CltAw90_.js";import{t as A}from"./Switch-CiVMbA0d.js";var j=e(O(),1),M=`tens_sprints_opened`,oe=()=>{try{let e=JSON.parse(localStorage.getItem(M)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},N=(e,t)=>{let n={...oe(),[e]:t};try{localStorage.setItem(M,JSON.stringify(n))}catch{}return n},P=m(),F=S.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,I=S.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,se=S.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,ce={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},le=S.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,ue=S.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,de=S.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,fe=S.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,pe=S.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,me=S(b)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,he=S.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,ge=S(I).attrs({as:`div`})`
  display: grid;
  gap: 0.25rem;
  justify-items: start;
  margin: 0.6rem 0 0;
  font-size: clamp(0.8rem, 3.5vw, 0.9rem);
  line-height: 1.25;
  overflow-wrap: anywhere;
`,_e=e=>`${Math.round(e*100)}%`,ve={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},ye={"10m":`good`,"1h":`info`,"10h":`violet`},L=(e,t)=>e.color[ye[t]]??e.color.accent,be=S(_)`
  border-left: 3px solid ${e=>L(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,xe=S.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,Se=S.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,Ce=S.span`
  color: ${e=>L(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,R=S.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,we=S(R)`
  margin-inline-start: auto;
  white-space: nowrap;
`,z=S.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,Te=S(z).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,Ee=S(R).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,De=S.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,B=S.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,Oe=S.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,V=S.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,H=S.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,ke=S(H)`
  margin-inline-start: auto;
`,U=S(b)`
  min-height: 2.75rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,Ae=S(b)`
  min-height: 2.75rem;
  padding: 0 0.75em;
`,W=S(b)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
  min-width: 2.75rem;
  padding: 0 0.7em;
`,je=S.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 6px;
  overflow: hidden;

  > span {
    background: ${e=>L(e.theme,e.$formatId)};
    display: block;
    height: 100%;
    width: ${e=>e.$percent}%;
  }
`,Me=S.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,G=S.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,K=S(b)`
  align-self: start;
  min-height: 2.75rem;
  padding-inline: ${e=>e.theme.space.sm};
`,Ne=S.div`
  display: flex;
  flex-direction: column;
`,q=S.section`
  background: ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: ${e=>e.theme.shadow.md};
  color: ${e=>e.theme.color.text};
  position: absolute;
  inset: auto 0 calc(100% + 0.4rem);
  width: min(27rem, calc(100% - 2rem));
  max-height: min(65dvh, calc(100dvh - 10rem - env(safe-area-inset-top) - env(safe-area-inset-bottom)));
  overflow-y: auto;
  overscroll-behavior: contain;
  margin: 0 auto;
  padding: ${e=>e.theme.space.md};
`,J=S.h2`
  color: ${e=>L(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,Y=S.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,Pe=S.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,X=S(b)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Z=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},Fe=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Z(e)},Ie=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Le=S.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$global?2:5}, minmax(0, 1fr));
  gap: 0.3rem;
  margin-top: 0.65rem;

  > span:first-child {
    grid-column: 1 / -1;
  }
`,Re=S.button`
  background: ${e=>e.$on?`color-mix(in srgb, ${e.theme.color.good} 18%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$on?e.theme.color.good:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.$on?e.theme.color.good:e.theme.color.textMuted};
  cursor: pointer;
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  min-width: 0;
  min-height: 2.75rem;
  padding: 0.1rem 0.15rem;

  > svg {
    width: 0.64rem;
    height: 0.64rem;
    margin-inline-start: 0.13rem;
    vertical-align: -0.02rem;
  }

  &:not(:disabled):hover {
    border-color: ${e=>e.theme.color.accent};
  }

  &:disabled {
    border-style: dashed;
    cursor: default;
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,ze=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Ie.map(e=>{let i=y.filter(t=>t.group===e.id);return(0,P.jsxs)(Le,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,P.jsx)(Me,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,P.jsxs)(Re,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,P.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,P.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,P.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},Be=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Ve(e);return(0,P.jsxs)(P.Fragment,{children:[i.length>0&&(0,P.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,P.jsx)($,{children:`Conditions`}),(0,P.jsx)(De,{children:i.map(e=>(0,P.jsx)(B,{$tone:e.tone,children:e.text},e.text))})]}),(0,P.jsx)(ze,{def:e,isOn:t,onToggle:n})]})},Ve=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${E(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),He={won:`✓ Won`,expired:`Expired`},Ue=S.dialog`
  background: ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  color: ${e=>e.theme.color.text};
  inset: auto 0 calc(${e=>e.theme.space.md} + env(safe-area-inset-bottom));
  margin: 0 auto;
  max-height: calc(100dvh - 2rem - env(safe-area-inset-top) - env(safe-area-inset-bottom));
  max-width: calc(100% - 2rem - env(safe-area-inset-left) - env(safe-area-inset-right));
  overflow: auto;
  overscroll-behavior: contain;
  padding: clamp(0.7rem, 4vw, ${e=>e.theme.space.lg});
  width: 27rem;

  &::backdrop {
    background: color-mix(in srgb, ${e=>e.theme.color.page} 68%, transparent);
  }
`,We=S.div`
  background: ${e=>e.theme.color.surfaceRaised};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} 0;
`,Ge=S.h2`
  color: ${e=>L(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Q=S.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,$=S(F).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ke=S(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,qe=({result:e})=>(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`strong`,{children:He[e.lastOutcome]??He.expired}),e.bestSeconds!=null&&` · best ${Z(e.bestSeconds)}`]}),Je=e=>Z(e.def.limitSeconds-e.simSeconds),Ye=e=>Math.round(f(e)*100),Xe=({format:e,def:n,period:r,current:i,reward:a,rewarded:o,now:s,result:c,run:u,autoPause:d,timePending:f=!1,inPanel:p=!1,onAutoPause:m,onClose:h,onStart:g,onRunAction:_,onToggle:ee})=>{let v=(0,j.useRef)(null),y=(0,j.useRef)(null),b=(0,j.useRef)(null),te=(0,j.useRef)(null),[x,S]=(0,j.useState)(null),[C,E]=(0,j.useState)(``),[ne,D]=(0,j.useState)({}),ie=!u&&i?T(r,e.id):{},O=e=>u?w(u.game,e):ne[e]??ie[e]??!1,ae=(e,t)=>{u?ee(e,t):D(n=>({...n,[e]:t}))},k=!!(x&&u?.startedAt===x.startedAt),M=x?.kind===`restart`,oe=l(u,e.id,s),N=M?`Restart`:`Forfeit`;(0,j.useLayoutEffect)(()=>{if(p)return;let e=v.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),y.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[p]),(0,j.useLayoutEffect)(()=>{k&&b.current?.focus()},[k]),(0,j.useLayoutEffect)(()=>{C&&te.current?.focus()},[C]);let F=()=>{k?(S(null),y.current.focus()):h()},I=()=>{let e=_(x);if(S(null),e)E(e);else if(p){y.current?.focus();let e=se.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},se=(0,j.useRef)(null);(0,j.useEffect)(()=>{let e=se.current;if(!p||!k||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),S(null),y.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[p,k]);let ce=p?{ref:se}:{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),F()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&F()},ref:v,role:`dialog`};return(0,P.jsxs)(p?We:Ue,{...ce,children:[(0,P.jsxs)(G,{children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(Ge,{$formatId:e.id,ref:y,tabIndex:-1,children:t(n).title}),(0,P.jsxs)(R,{children:[e.cadenceLabel,` Sprint · `,e.label,!i&&` · from ${r}`]})]}),!p&&(0,P.jsx)(X,{"aria-label":`Close Sprint details`,onClick:h,type:`button`,variant:`ghost`,children:`×`})]}),(0,P.jsxs)(Q,{children:[(0,P.jsx)($,{children:`Objective`}),(0,P.jsx)(z,{children:n.objective.label})]}),(i||u)&&(0,P.jsx)(Be,{def:n,formatId:e.id,isOn:O,onToggle:ae}),(a||i&&u)&&(0,P.jsxs)(Q,{children:[a&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)($,{children:`Reward`}),(0,P.jsxs)(`div`,{children:[o?`✓ `:``,a]})]}),i&&u&&(0,P.jsxs)(R,{children:[`Resets in `,Fe(re(e.id,s)/1e3)]})]}),(0,P.jsx)(Q,{children:(0,P.jsxs)(he,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,P.jsx)($,{children:`Auto-pause`}),(0,P.jsx)(A,{$on:d,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":d,onClick:()=>m(!d)})]})}),u?(0,P.jsxs)(Q,{children:[(0,P.jsx)($,{children:`This run`}),(0,P.jsx)(V,{children:(0,P.jsxs)(`strong`,{children:[oe?`Paused · `:``,Ye(u),`% · `,Je(u),` left`]})}),!i&&(0,P.jsx)(R,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),C&&(0,P.jsx)(Me,{ref:te,role:`status`,tabIndex:-1,children:C}),k?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(`strong`,{children:[N,` this Sprint?`]}),(0,P.jsxs)(R,{children:[`This run’s progress is lost`,M?` and a fresh run starts.`:`.`]}),(0,P.jsxs)(H,{children:[(0,P.jsx)(U,{ref:b,onClick:F,type:`button`,variant:`neutral`,children:`Cancel`}),(0,P.jsx)(U,{onClick:I,type:`button`,variant:M?`prestige`:`danger`,children:N})]})]}):(0,P.jsxs)(H,{children:[i&&(0,P.jsx)(W,{"aria-label":`restart sprint ${e.id}`,disabled:f,onClick:()=>S({kind:`restart`,startedAt:u.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,P.jsx)(W,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>S({kind:`forfeit`,startedAt:u.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,P.jsxs)(P.Fragment,{children:[c&&(0,P.jsxs)(Q,{children:[(0,P.jsx)($,{children:`Result`}),(0,P.jsx)(V,{$won:c.lastOutcome===`won`,children:(0,P.jsx)(qe,{result:c})})]}),i&&(0,P.jsxs)(Ke,{children:[(0,P.jsxs)(Oe,{children:[(0,P.jsxs)(R,{children:[`Resets in `,Fe(re(e.id,s)/1e3)]}),(0,P.jsx)(U,{"aria-label":`${c?`replay`:`start`} sprint ${e.id}`,disabled:f,onClick:()=>g(ne),type:`button`,variant:`prestige`,children:c?`↻ Replay`:`Start`})]}),(0,P.jsx)(R,{children:f?`Waiting for the new period.`:(0,P.jsxs)(P.Fragment,{children:[`Your timer starts when you tap `,c?`Replay`:`Start`,`.`]})})]})]})]})},Ze=({format:e,run:t,actions:n,onBack:r,onDetails:i})=>{let{setTrialViewing:a}=n,[o,s]=(0,j.useState)(!1),c=(0,j.useId)(),l=(0,j.useId)(),u=(0,j.useRef)(null),d=(0,j.useRef)(null),f=(0,j.useRef)(null),p=()=>{u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1)};(0,j.useLayoutEffect)(()=>{o&&d.current?.focus({preventScroll:!0})},[o]),(0,j.useEffect)(()=>{if(!o)return;let e=e=>{u.current?.contains(e.target)||f.current?.contains(e.target)||(u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1))},t=e=>{e.key===`Escape`&&(u.current?.contains(e.target)||f.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),f.current?.focus({preventScroll:!0}),s(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[o]),(0,j.useLayoutEffect)(()=>(a(e.id,!0),()=>a(e.id,!1)),[e.id,a]);let m=(t,r)=>n.dailyPlay(e.id,t,r),h=Ye(t),g=t.def.objective??{label:``,target:0},_=t.metrics?.[g.key]??0,ee=Je(t),v=o?(0,P.jsxs)(q,{"aria-labelledby":l,"data-no-view-swipe":!0,id:c,ref:u,role:`dialog`,children:[(0,P.jsxs)(G,{children:[(0,P.jsxs)(`div`,{children:[(0,P.jsxs)(J,{$formatId:e.id,id:l,ref:d,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,P.jsx)(R,{children:e.label})]}),(0,P.jsx)(X,{"aria-label":`Close Sprint controls`,onClick:p,type:`button`,variant:`ghost`,children:`×`})]}),(0,P.jsxs)(Y,{children:[(0,P.jsx)(z,{children:g.label}),(0,P.jsxs)(R,{children:[`Now `,E(_),` · `,ee,` left`]})]}),(0,P.jsx)(Be,{def:t.def,formatId:e.id,isOn:e=>w(t.game,e),onToggle:(e,t)=>m(`automation`,{key:e,enabled:t})}),(0,P.jsx)(Pe,{children:(0,P.jsx)(Ae,{"aria-label":`sprint ${e.id} details`,onClick:()=>{f.current?.focus({preventScroll:!0}),s(!1),i()},type:`button`,variant:`plain`,children:`Details`})})]}):null,y={state:t.game,goal:{percent:h,label:`${h}% · ${g.label}`,timeLeft:ee,ariaLabel:`progress toward the sprint objective: ${g.label}`,panel:v,panelId:o?c:void 0,open:o,onToggle:()=>o?p():s(!0),triggerRef:f},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>m(`buyTier`,e),buyTickspeedMultiplier:e=>m(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>m(`clockSpeed`),scaleUp:()=>m(`scaleUp`),overclock:()=>m(`overclock`),consumeXpForLastTierTickspeed:e=>m(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,P.jsxs)(Ne,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,P.jsx)(K,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,P.jsx)(x,{game:y})]})},Qe=(e,t,n)=>{let[r,i]=(0,j.useState)({});return(0,j.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-CHRgtTXU.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},$e=({formatId:e,period:t,onOpened:n})=>((0,j.useEffect)(()=>{n(e,t)},[e,t]),null),et=({state:e,actions:c,afterSprints:f,onPick:m,onRunViewChange:_,onlineTimeMs:v,initialRunFormat:y=null})=>{let[b,x]=(0,j.useState)(()=>Date.now()),S=v??b,w=()=>v??Date.now(),[T,E]=(0,j.useState)(()=>e.daily.runs[y]?y:null),O=Qe(i(`10m`,S),i(`1h`,S),i(`10h`,S)),[k,A]=(0,j.useState)(null);(0,j.useEffect)(()=>{if(v!==void 0)return;let e=window.setInterval(()=>x(Date.now()),1e3);return()=>window.clearInterval(e)},[v!==void 0]);let M=p(e,S),{streak:F,repair:I,run:he}=M,ye=n(e,S,M),L=e=>`${e} Checkpoint${e===1?``:`s`} received`,z=d(e),De=z?h(e):[],B=e.daily.checkpoints??0,H=(t,n)=>{if(ae[t]===`monthlySpeed`)return e.daily.rewarded?.[`${n}|${t}`]===!0?`🎁 1 Checkpoint`:`🎁 +${_e(C)} Factory speed`;if(!z)return null;let i=e.daily.rewardTiers?.[`${n}|${t}`]??r(e,t);return`🎁 1 ${o[i-1]}`},W=T?e.daily.runs[T]:null,Me=D.find(e=>e.id===T);(0,j.useLayoutEffect)(()=>{_?.(!!W)},[_,W]);let G=(0,j.useRef)(null),K=e=>{m?.(e),G.current=e,E(e)},[Ne,q]=(0,j.useState)(oe),[J,Y]=(0,j.useState)(null),Pe=e=>{let t=v===void 0?c.dailyStart(e):c.dailyStart(e,{period:i(e,w())});(v===void 0||t!==!1)&&K(e)},X=t=>{let n=e.daily.runs[t.id],r=n?.def.dateId??i(t.id,w());q(N(t.id,r)),A({format:t,period:r,def:n?.def}),m?.(t.id),G.current=t.id},Z=(t,n,r)=>{if(!n.wide){X(t);return}let a=e.daily.runs[t.id];q(N(t.id,a?.def.dateId??i(t.id,w()))),n.show(r)},Ie=(0,j.useRef)({}),Le=s(),Re=(0,j.useRef)(k);Re.current=k,(0,j.useEffect)(()=>{if(!Le)return;let e=Re.current?.format.id??G.current;G.current=null,e&&Ie.current[e]?.show(),A(null)},[Le]);let ze=(e,t)=>q(N(e,t)),Be=()=>k&&Ve(k,{close:()=>A(null)}),Ve=(t,{close:n,inPanel:r=!1})=>{let{format:a,period:o}=t,s=e.daily.runs[a.id],l=s?.def.dateId===o?s:null,d=o===i(a.id,S)&&!l?.pauseLocked,f=e.daily.results[o]?.[a.id];return(0,P.jsx)(Xe,{inPanel:r,autoPause:u(e,a.id),current:d,timePending:v!==void 0&&!ne(a.id,S,o),def:l?.def??t.def??ie(o,a.id),format:a,now:S,onAutoPause:e=>c.setTrialAutoPause(a.id,e),onClose:n,onRunAction:({kind:t,startedAt:r})=>{if(!l||l.startedAt!==r)return`This Sprint has already ended.`;if(t===`restart`&&!te(e,a.id,w()))return x(w()),`This period ended. You can finish the Sprint or forfeit it.`;if(t===`restart`){let e=v===void 0?c.dailyRestart(a.id):c.dailyRestart(a.id,o);if(v!==void 0&&e===!1)return`Waiting for the current period to be confirmed.`}else c.dailyForfeit(a.id),T===a.id&&E(null);return n(),null},onToggle:(e,t)=>c.dailyPlay(a.id,`automation`,{key:e,enabled:t}),onStart:e=>{let t=i(a.id,w());if(t!==o){x(w()),r||A({format:a,period:t});return}let s=v!==void 0||Object.keys(e).length?c.dailyStart(a.id,{period:o,automations:e}):c.dailyStart(a.id);(v===void 0||s!==!1)&&(K(a.id),n())},period:o,result:f,reward:H(a.id,o),rewarded:!!e.daily.rewarded?.[`${o}|${a.id}`],run:l},`${a.id}|${o}`)};return(0,P.jsxs)(`div`,{"aria-label":`sprints page`,children:[W?(0,P.jsx)(Ze,{actions:c,format:Me,onBack:()=>E(null),onDetails:()=>X(Me),run:W}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(se,{children:[(0,P.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${he}/10 unbroken Dailies`,children:[`🔥 `,F,F>0?` (+${_e(F*ee)} speed)`:``]}),(B>0||I)&&(0,P.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${B} ${B===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,B,B>0?` (+${_e(B*.02)} speed)`:``]})]}),(0,P.jsx)(le,{"aria-label":`Last 10 Daily Sprints`,children:ye.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=ce[t],o=`${e}: ${i}${n>0?` · ${L(n)}`:``}`;return(0,P.jsxs)(ue,{$tone:a,"aria-label":o,title:o,children:[(0,P.jsx)(de,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,P.jsx)(fe,{"aria-hidden":`true`,children:`📍`})]},e)})}),I&&(0,P.jsx)(pe,{"aria-label":`sprint checkpoints`,children:(0,P.jsxs)(me,{"aria-label":`repair ${I.dates.length} missed ${I.dates.length===1?`day`:`days`} for ${I.cost}`,title:B<I.cost?`Not enough Checkpoints`:void 0,disabled:B<I.cost,$pulse:B>=I.cost,onClick:()=>c.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,I.cost]})}),(0,P.jsx)(xe,{children:D.map(n=>{let r=e.daily.runs[n.id],o=i(n.id,S),s=e.daily.results[o]?.[n.id],c=!r&&!s&&H(n.id,o),u=r&&(r.pauseLocked||r.def.dateId!==o),d=l(r,n.id,S),f=d?`Resume`:`Continue`,p=r?Ye(r):0,m=!!(r||s),h=r?t(r.def):O[n.id]?.period===o?O[n.id]:null;return(0,P.jsx)(a,{id:n.id,title:`${n.cadenceLabel} Sprint`,children:e=>(Ie.current[n.id]=e,(0,P.jsxs)(be,{$formatId:n.id,"aria-label":`sprint ${n.id}`,children:[(0,P.jsxs)(Se,{children:[(0,P.jsx)(Ce,{$formatId:n.id,children:n.cadenceLabel}),(0,P.jsxs)(R,{children:[`· `,ve[n.id]]}),(0,P.jsxs)(we,{"aria-label":`sprint ${n.id} reset`,children:[`Resets in `,Fe(re(n.id,S)/1e3)]})]}),(0,P.jsx)(Te,{children:h?.title??`${n.cadenceLabel} Sprint`}),(0,P.jsx)(Ee,{children:h?.hook??n.style}),(0,P.jsxs)(Oe,{children:[(r||s||c)&&(0,P.jsx)(V,{$won:s?.lastOutcome===`won`&&!r,children:r?(0,P.jsxs)(P.Fragment,{children:[u&&(0,P.jsxs)(R,{children:[`From `,r.def.dateId,` · `]}),(0,P.jsxs)(`strong`,{children:[d?`Paused · `:``,p,`% · `,Je(r),` left`]})]}):s?(0,P.jsx)(qe,{result:s}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`strong`,{children:`Not started`}),(0,P.jsx)(`br`,{}),(0,P.jsx)(`span`,{"aria-label":`sprint ${n.id} reward`,style:{overflowWrap:`anywhere`},children:c})]})}),!r&&!s&&!c&&(0,P.jsx)(V,{children:`Not started`}),(0,P.jsxs)(ke,{children:[m?(0,P.jsx)(Ae,{"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`sprint ${n.id} details`,onClick:t=>Z(n,e,t),type:`button`,variant:`plain`,children:`Details`}):(0,P.jsx)(U,{$pulse:Ne[n.id]!==o,"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`open sprint ${n.id}`,onClick:t=>Z(n,e,t),type:`button`,variant:`prestige`,children:`Open`}),!r&&s&&(0,P.jsx)(U,{"aria-label":`reattempt sprint ${n.id}`,disabled:v!==void 0&&!ne(n.id,S,o),onClick:()=>n.cadence===`monthly`?Y(n):Pe(n.id),type:`button`,variant:`primary`,children:`↻ Replay`}),r&&(0,P.jsxs)(U,{"aria-label":`${f.toLowerCase()} sprint ${n.id}`,onClick:()=>K(n.id),type:`button`,variant:`primary`,children:[`▶ `,f]})]})]}),r&&(0,P.jsx)(je,{$formatId:n.id,$percent:p,"aria-label":`sprint ${n.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":p,role:`progressbar`,children:(0,P.jsx)(`span`,{})}),e.wide&&e.render((0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)($e,{formatId:n.id,onOpened:ze,period:r?.def.dateId??o}),Ve({format:n,period:r?.def.dateId??o},{close:()=>{},inPanel:!0})]}))]}))},n.id)})}),De.length>0&&(0,P.jsxs)(ge,{"aria-label":`pending Sprint rewards`,children:[(0,P.jsx)(`strong`,{children:`Rewards pending`}),(0,P.jsx)(`span`,{children:`Stored or used automatically when there’s room.`})]}),f]}),Be(),(0,P.jsx)(g,{confirmLabel:`Replay`,onCancel:()=>Y(null),onConfirm:()=>{Pe(J.id),Y(null)},open:!!J,title:J?`Replay ${J.cadenceLabel} Sprint?`:``,children:J&&`Starts a new run lasting ${J.label}.`})]})},tt=S.aside`
  margin-top: 0.85rem;
  padding-top: 0.7rem;
  border-top: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.5;

  & a {
    color: ${e=>e.theme.color.text};
    text-underline-offset: 0.15em;
  }
`,nt=(0,P.jsxs)(tt,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,P.jsx)(`a`,{href:`https://tens.mohanpednekar.com/ios/`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · `,(0,P.jsx)(`a`,{href:`https://tens.mohanpednekar.com/android/`,target:`_blank`,rel:`noreferrer`,children:`Android planned`}),`.`]}),rt=({game:e,tabletSinglePage:t=!1,initialRunFormat:n=null})=>{let[r,i]=(0,j.useState)(()=>!!(n&&e.state.daily.runs[n])),[a,o]=(0,j.useState)(n),s=a??D.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,P.jsx)(c,{defaultId:s,enabled:t&&!r,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,P.jsxs)(k,{children:[(0,P.jsx)(v,{title:`Sprints`}),(0,P.jsx)(et,{initialRunFormat:n,actions:e.actions,state:e.state,onlineTimeMs:e.onlineTimeMs,afterSprints:nt,onPick:o,onRunViewChange:i})]})})};export{rt as default};