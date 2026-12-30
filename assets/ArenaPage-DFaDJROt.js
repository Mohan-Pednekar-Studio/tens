import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Ai as t,At as n,Ca as r,Ct as i,Dt as a,Et as o,G as s,J as c,K as l,Mt as u,Nr as d,Nt as f,Ot as p,St as m,Ti as h,Tt as g,U as ee,W as _,Yi as te,Z as v,_t as y,bt as ne,c as b,di as x,jt as S,kt as C,la as w,qi as re,s as T,vt as E,wt as ie,xt as ae,ya as D,yt as oe}from"./index-tVpXEYO0.js";import{n as O}from"./ChallengesPage-AwnRxFN0.js";import{t as k}from"./Switch-CYDNBGzx.js";var A=e(r(),1),j=`tens_sprints_opened`,se=()=>{try{let e=JSON.parse(localStorage.getItem(j)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},M=(e,t)=>{let n={...se(),[e]:t};try{localStorage.setItem(j,JSON.stringify(n))}catch{}return n},N=t(),P=D.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,F=D.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,I=D.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,ce={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},le=D.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,ue=D.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,de=D.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,fe=D.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,pe=D.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,me=D(h)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,he=D.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,ge=D(F).attrs({as:`div`})`
  display: grid;
  gap: 0.25rem;
  justify-items: start;
  margin: 0.6rem 0 0;
  font-size: clamp(0.8rem, 3.5vw, 0.9rem);
  line-height: 1.25;
  overflow-wrap: anywhere;
`,_e=e=>`${Math.round(e*100)}%`,ve={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},ye={"10m":`good`,"1h":`info`,"10h":`violet`},L=(e,t)=>e.color[ye[t]]??e.color.accent,be=D(_)`
  border-left: 3px solid ${e=>L(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,xe=D.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,Se=D.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,Ce=D.span`
  color: ${e=>L(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,R=D.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,we=D(R)`
  margin-inline-start: auto;
  white-space: nowrap;
`,z=D.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,Te=D(z).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,Ee=D(R).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,De=D.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,B=D.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,Oe=D.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,V=D.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,H=D.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,ke=D(H)`
  margin-inline-start: auto;
`,U=D(h)`
  min-height: 2.75rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,Ae=D(h)`
  min-height: 2.75rem;
  padding: 0 0.75em;
`,W=D(h)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
  min-width: 2.75rem;
  padding: 0 0.7em;
`,je=D.div`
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
`,Me=D.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,G=D.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,K=D(h)`
  align-self: start;
  min-height: 2.75rem;
  padding-inline: ${e=>e.theme.space.sm};
`,Ne=D.div`
  display: flex;
  flex-direction: column;
`,q=D.section`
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
`,J=D.h2`
  color: ${e=>L(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,Y=D.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,Pe=D.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,X=D(h)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Z=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},Fe=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Z(e)},Ie=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Le=D.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$global?2:5}, minmax(0, 1fr));
  gap: 0.3rem;
  margin-top: 0.65rem;

  > span:first-child {
    grid-column: 1 / -1;
  }
`,Re=D.button`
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
`,ze=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Ie.map(e=>{let i=y.filter(t=>t.group===e.id);return(0,N.jsxs)(Le,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,N.jsx)(Me,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,N.jsxs)(Re,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,N.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,N.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,N.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},Be=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Ve(e);return(0,N.jsxs)(N.Fragment,{children:[i.length>0&&(0,N.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,N.jsx)($,{children:`Conditions`}),(0,N.jsx)(De,{children:i.map(e=>(0,N.jsx)(B,{$tone:e.tone,children:e.text},e.text))})]}),(0,N.jsx)(ze,{def:e,isOn:t,onToggle:n})]})},Ve=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${x(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),He={won:`✓ Won`,expired:`Expired`},Ue=D.dialog`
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
`,We=D.div`
  background: ${e=>e.theme.color.surfaceRaised};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} 0;
`,Ge=D.h2`
  color: ${e=>L(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Q=D.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,$=D(P).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ke=D(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,qe=({result:e})=>(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`strong`,{children:He[e.lastOutcome]??He.expired}),e.bestSeconds!=null&&` · best ${Z(e.bestSeconds)}`]}),Je=e=>Z(e.def.limitSeconds-e.simSeconds),Ye=e=>Math.round(p(e)*100),Xe=({format:e,def:t,period:r,current:i,reward:a,rewarded:o,now:s,result:c,run:l,autoPause:d,timePending:f=!1,inPanel:p=!1,onAutoPause:m,onClose:h,onStart:g,onRunAction:ee,onToggle:_})=>{let te=(0,A.useRef)(null),v=(0,A.useRef)(null),y=(0,A.useRef)(null),ne=(0,A.useRef)(null),[b,x]=(0,A.useState)(null),[w,re]=(0,A.useState)(``),[T,E]=(0,A.useState)({}),ae=!l&&i?C(r,e.id):{},D=e=>l?S(l.game,e):T[e]??ae[e]??!1,oe=(e,t)=>{l?_(e,t):E(n=>({...n,[e]:t}))},O=!!(b&&l?.startedAt===b.startedAt),j=b?.kind===`restart`,se=u(l,e.id,s),M=j?`Restart`:`Forfeit`;(0,A.useLayoutEffect)(()=>{if(p)return;let e=te.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),v.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[p]),(0,A.useLayoutEffect)(()=>{O&&y.current?.focus()},[O]),(0,A.useLayoutEffect)(()=>{w&&ne.current?.focus()},[w]);let P=()=>{O?(x(null),v.current.focus()):h()},F=()=>{let e=ee(b);if(x(null),e)re(e);else if(p){v.current?.focus();let e=I.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},I=(0,A.useRef)(null);(0,A.useEffect)(()=>{let e=I.current;if(!p||!O||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),x(null),v.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[p,O]);let ce=p?{ref:I}:{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),P()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&P()},ref:te,role:`dialog`};return(0,N.jsxs)(p?We:Ue,{...ce,children:[(0,N.jsxs)(G,{children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(Ge,{$formatId:e.id,ref:v,tabIndex:-1,children:n(t).title}),(0,N.jsxs)(R,{children:[e.cadenceLabel,` Sprint · `,e.label,!i&&` · from ${r}`]})]}),!p&&(0,N.jsx)(X,{"aria-label":`Close Sprint details`,onClick:h,type:`button`,variant:`ghost`,children:`×`})]}),(0,N.jsxs)(Q,{children:[(0,N.jsx)($,{children:`Objective`}),(0,N.jsx)(z,{children:t.objective.label})]}),(i||l)&&(0,N.jsx)(Be,{def:t,formatId:e.id,isOn:D,onToggle:oe}),(a||i&&l)&&(0,N.jsxs)(Q,{children:[a&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)($,{children:`Reward`}),(0,N.jsxs)(`div`,{children:[o?`✓ `:``,a]})]}),i&&l&&(0,N.jsxs)(R,{children:[`Resets in `,Fe(ie(e.id,s)/1e3)]})]}),(0,N.jsx)(Q,{children:(0,N.jsxs)(he,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,N.jsx)($,{children:`Auto-pause`}),(0,N.jsx)(k,{$on:d,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":d,onClick:()=>m(!d)})]})}),l?(0,N.jsxs)(Q,{children:[(0,N.jsx)($,{children:`This run`}),(0,N.jsx)(V,{children:(0,N.jsxs)(`strong`,{children:[se?`Paused · `:``,Ye(l),`% · `,Je(l),` left`]})}),!i&&(0,N.jsx)(R,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),w&&(0,N.jsx)(Me,{ref:ne,role:`status`,tabIndex:-1,children:w}),O?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(`strong`,{children:[M,` this Sprint?`]}),(0,N.jsxs)(R,{children:[`This run’s progress is lost`,j?` and a fresh run starts.`:`.`]}),(0,N.jsxs)(H,{children:[(0,N.jsx)(U,{ref:y,onClick:P,type:`button`,variant:`neutral`,children:`Cancel`}),(0,N.jsx)(U,{onClick:F,type:`button`,variant:j?`prestige`:`danger`,children:M})]})]}):(0,N.jsxs)(H,{children:[i&&(0,N.jsx)(W,{"aria-label":`restart sprint ${e.id}`,disabled:f,onClick:()=>x({kind:`restart`,startedAt:l.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,N.jsx)(W,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>x({kind:`forfeit`,startedAt:l.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,N.jsxs)(N.Fragment,{children:[c&&(0,N.jsxs)(Q,{children:[(0,N.jsx)($,{children:`Result`}),(0,N.jsx)(V,{$won:c.lastOutcome===`won`,children:(0,N.jsx)(qe,{result:c})})]}),i&&(0,N.jsxs)(Ke,{children:[(0,N.jsxs)(Oe,{children:[(0,N.jsxs)(R,{children:[`Resets in `,Fe(ie(e.id,s)/1e3)]}),(0,N.jsx)(U,{"aria-label":`${c?`replay`:`start`} sprint ${e.id}`,disabled:f,onClick:()=>g(T),type:`button`,variant:`prestige`,children:c?`↻ Replay`:`Start`})]}),(0,N.jsx)(R,{children:f?`Waiting for the new period.`:(0,N.jsxs)(N.Fragment,{children:[`Your timer starts when you tap `,c?`Replay`:`Start`,`.`]})})]})]})]})},Ze=({format:e,run:t,actions:n,onBack:r,onDetails:i})=>{let{setTrialViewing:a}=n,[o,s]=(0,A.useState)(!1),c=(0,A.useId)(),l=(0,A.useId)(),u=(0,A.useRef)(null),d=(0,A.useRef)(null),f=(0,A.useRef)(null),p=()=>{u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1)};(0,A.useLayoutEffect)(()=>{o&&d.current?.focus({preventScroll:!0})},[o]),(0,A.useEffect)(()=>{if(!o)return;let e=e=>{u.current?.contains(e.target)||f.current?.contains(e.target)||(u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1))},t=e=>{e.key===`Escape`&&(u.current?.contains(e.target)||f.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),f.current?.focus({preventScroll:!0}),s(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[o]),(0,A.useLayoutEffect)(()=>(a(e.id,!0),()=>a(e.id,!1)),[e.id,a]);let m=(t,r)=>n.dailyPlay(e.id,t,r),h=Ye(t),g=t.def.objective??{label:``,target:0},ee=t.metrics?.[g.key]??0,_=Je(t),te=o?(0,N.jsxs)(q,{"aria-labelledby":l,"data-no-view-swipe":!0,id:c,ref:u,role:`dialog`,children:[(0,N.jsxs)(G,{children:[(0,N.jsxs)(`div`,{children:[(0,N.jsxs)(J,{$formatId:e.id,id:l,ref:d,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,N.jsx)(R,{children:e.label})]}),(0,N.jsx)(X,{"aria-label":`Close Sprint controls`,onClick:p,type:`button`,variant:`ghost`,children:`×`})]}),(0,N.jsxs)(Y,{children:[(0,N.jsx)(z,{children:g.label}),(0,N.jsxs)(R,{children:[`Now `,x(ee),` · `,_,` left`]})]}),(0,N.jsx)(Be,{def:t.def,formatId:e.id,isOn:e=>S(t.game,e),onToggle:(e,t)=>m(`automation`,{key:e,enabled:t})}),(0,N.jsx)(Pe,{children:(0,N.jsx)(Ae,{"aria-label":`sprint ${e.id} details`,onClick:()=>{f.current?.focus({preventScroll:!0}),s(!1),i()},type:`button`,variant:`plain`,children:`Details`})})]}):null,v={state:t.game,goal:{percent:h,label:`${h}% · ${g.label}`,timeLeft:_,ariaLabel:`progress toward the sprint objective: ${g.label}`,panel:te,panelId:o?c:void 0,open:o,onToggle:()=>o?p():s(!0),triggerRef:f},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>m(`buyTier`,e),buyTickspeedMultiplier:e=>m(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>m(`clockSpeed`),scaleUp:()=>m(`scaleUp`),overclock:()=>m(`overclock`),consumeXpForLastTierTickspeed:e=>m(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,N.jsxs)(Ne,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,N.jsx)(K,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,N.jsx)(b,{game:v})]})},Qe=(e,t,n)=>{let[r,i]=(0,A.useState)({});return(0,A.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-DJFMs3v9.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},$e=({formatId:e,period:t,onOpened:n})=>((0,A.useEffect)(()=>{n(e,t)},[e,t]),null),et=({state:e,actions:t,afterSprints:r,onPick:l,onRunViewChange:p,onlineTimeMs:h,initialRunFormat:_=null})=>{let[v,y]=(0,A.useState)(()=>Date.now()),b=h??v,x=()=>h??Date.now(),[S,C]=(0,A.useState)(()=>e.daily.runs[_]?_:null),D=Qe(o(`10m`,b),o(`1h`,b),o(`10h`,b)),[O,k]=(0,A.useState)(null);(0,A.useEffect)(()=>{if(h!==void 0)return;let e=window.setInterval(()=>y(Date.now()),1e3);return()=>window.clearInterval(e)},[h!==void 0]);let j=m(e,b),{streak:P,repair:F,run:he}=j,ye=i(e,b,j),L=e=>`${e} Checkpoint${e===1?``:`s`} received`,z=d(e),De=z?g(e):[],B=e.daily.checkpoints??0,H=(t,n)=>{if(oe[t]===`monthlySpeed`)return e.daily.rewarded?.[`${n}|${t}`]===!0?`🎁 1 Checkpoint`:`🎁 +${_e(w)} Factory speed`;if(!z)return null;let r=e.daily.rewardTiers?.[`${n}|${t}`]??a(e,t);return`🎁 1 ${re[r-1]}`},W=S?e.daily.runs[S]:null,Me=E.find(e=>e.id===S);(0,A.useLayoutEffect)(()=>{p?.(!!W)},[p,W]);let G=(0,A.useRef)(null),K=e=>{l?.(e),G.current=e,C(e)},[Ne,q]=(0,A.useState)(se),[J,Y]=(0,A.useState)(null),Pe=e=>{let n=h===void 0?t.dailyStart(e):t.dailyStart(e,{period:o(e,x())});(h===void 0||n!==!1)&&K(e)},X=t=>{let n=e.daily.runs[t.id],r=n?.def.dateId??o(t.id,x());q(M(t.id,r)),k({format:t,period:r,def:n?.def}),l?.(t.id),G.current=t.id},Z=(t,n,r)=>{if(!n.wide){X(t);return}let i=e.daily.runs[t.id];q(M(t.id,i?.def.dateId??o(t.id,x()))),n.show(r)},Ie=(0,A.useRef)({}),Le=c(),Re=(0,A.useRef)(O);Re.current=O,(0,A.useEffect)(()=>{if(!Le)return;let e=Re.current?.format.id??G.current;G.current=null,e&&Ie.current[e]?.show(),k(null)},[Le]);let ze=(e,t)=>q(M(e,t)),Be=()=>O&&Ve(O,{close:()=>k(null)}),Ve=(n,{close:r,inPanel:i=!1})=>{let{format:a,period:s}=n,c=e.daily.runs[a.id],l=c?.def.dateId===s?c:null,u=s===o(a.id,b)&&!l?.pauseLocked,d=e.daily.results[s]?.[a.id];return(0,N.jsx)(Xe,{inPanel:i,autoPause:f(e,a.id),current:u,timePending:h!==void 0&&!T(a.id,b,s),def:l?.def??n.def??ae(s,a.id),format:a,now:b,onAutoPause:e=>t.setTrialAutoPause(a.id,e),onClose:r,onRunAction:({kind:n,startedAt:i})=>{if(!l||l.startedAt!==i)return`This Sprint has already ended.`;if(n===`restart`&&!ne(e,a.id,x()))return y(x()),`This period ended. You can finish the Sprint or forfeit it.`;if(n===`restart`){let e=h===void 0?t.dailyRestart(a.id):t.dailyRestart(a.id,s);if(h!==void 0&&e===!1)return`Waiting for the current period to be confirmed.`}else t.dailyForfeit(a.id),S===a.id&&C(null);return r(),null},onToggle:(e,n)=>t.dailyPlay(a.id,`automation`,{key:e,enabled:n}),onStart:e=>{let n=o(a.id,x());if(n!==s){y(x()),i||k({format:a,period:n});return}let c=h!==void 0||Object.keys(e).length?t.dailyStart(a.id,{period:s,automations:e}):t.dailyStart(a.id);(h===void 0||c!==!1)&&(K(a.id),r())},period:s,result:d,reward:H(a.id,s),rewarded:!!e.daily.rewarded?.[`${s}|${a.id}`],run:l},`${a.id}|${s}`)};return(0,N.jsxs)(`div`,{"aria-label":`sprints page`,children:[W?(0,N.jsx)(Ze,{actions:t,format:Me,onBack:()=>C(null),onDetails:()=>X(Me),run:W}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(I,{children:[(0,N.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${he}/10 unbroken Dailies`,children:[`🔥 `,P,P>0?` (+${_e(P*te)} speed)`:``]}),(B>0||F)&&(0,N.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${B} ${B===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,B,B>0?` (+${_e(B*.02)} speed)`:``]})]}),(0,N.jsx)(le,{"aria-label":`Last 10 Daily Sprints`,children:ye.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=ce[t],o=`${e}: ${i}${n>0?` · ${L(n)}`:``}`;return(0,N.jsxs)(ue,{$tone:a,"aria-label":o,title:o,children:[(0,N.jsx)(de,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,N.jsx)(fe,{"aria-hidden":`true`,children:`📍`})]},e)})}),F&&(0,N.jsx)(pe,{"aria-label":`sprint checkpoints`,children:(0,N.jsxs)(me,{"aria-label":`repair ${F.dates.length} missed ${F.dates.length===1?`day`:`days`} for ${F.cost}`,title:B<F.cost?`Not enough Checkpoints`:void 0,disabled:B<F.cost,$pulse:B>=F.cost,onClick:()=>t.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,F.cost]})}),(0,N.jsx)(xe,{children:E.map(t=>{let r=e.daily.runs[t.id],i=o(t.id,b),a=e.daily.results[i]?.[t.id],c=!r&&!a&&H(t.id,i),l=r&&(r.pauseLocked||r.def.dateId!==i),d=u(r,t.id,b),f=d?`Resume`:`Continue`,p=r?Ye(r):0,m=!!(r||a),g=r?n(r.def):D[t.id]?.period===i?D[t.id]:null;return(0,N.jsx)(s,{id:t.id,title:`${t.cadenceLabel} Sprint`,children:e=>(Ie.current[t.id]=e,(0,N.jsxs)(be,{$formatId:t.id,"aria-label":`sprint ${t.id}`,children:[(0,N.jsxs)(Se,{children:[(0,N.jsx)(Ce,{$formatId:t.id,children:t.cadenceLabel}),(0,N.jsxs)(R,{children:[`· `,ve[t.id]]}),(0,N.jsxs)(we,{"aria-label":`sprint ${t.id} reset`,children:[`Resets in `,Fe(ie(t.id,b)/1e3)]})]}),(0,N.jsx)(Te,{children:g?.title??`${t.cadenceLabel} Sprint`}),(0,N.jsx)(Ee,{children:g?.hook??t.style}),(0,N.jsxs)(Oe,{children:[(r||a||c)&&(0,N.jsx)(V,{$won:a?.lastOutcome===`won`&&!r,children:r?(0,N.jsxs)(N.Fragment,{children:[l&&(0,N.jsxs)(R,{children:[`From `,r.def.dateId,` · `]}),(0,N.jsxs)(`strong`,{children:[d?`Paused · `:``,p,`% · `,Je(r),` left`]})]}):a?(0,N.jsx)(qe,{result:a}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`strong`,{children:`Not started`}),(0,N.jsx)(`br`,{}),(0,N.jsx)(`span`,{"aria-label":`sprint ${t.id} reward`,style:{overflowWrap:`anywhere`},children:c})]})}),!r&&!a&&!c&&(0,N.jsx)(V,{children:`Not started`}),(0,N.jsxs)(ke,{children:[m?(0,N.jsx)(Ae,{"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`sprint ${t.id} details`,onClick:n=>Z(t,e,n),type:`button`,variant:`plain`,children:`Details`}):(0,N.jsx)(U,{$pulse:Ne[t.id]!==i,"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`open sprint ${t.id}`,onClick:n=>Z(t,e,n),type:`button`,variant:`prestige`,children:`Open`}),!r&&a&&(0,N.jsx)(U,{"aria-label":`reattempt sprint ${t.id}`,disabled:h!==void 0&&!T(t.id,b,i),onClick:()=>t.cadence===`monthly`?Y(t):Pe(t.id),type:`button`,variant:`primary`,children:`↻ Replay`}),r&&(0,N.jsxs)(U,{"aria-label":`${f.toLowerCase()} sprint ${t.id}`,onClick:()=>K(t.id),type:`button`,variant:`primary`,children:[`▶ `,f]})]})]}),r&&(0,N.jsx)(je,{$formatId:t.id,$percent:p,"aria-label":`sprint ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":p,role:`progressbar`,children:(0,N.jsx)(`span`,{})}),e.wide&&e.render((0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)($e,{formatId:t.id,onOpened:ze,period:r?.def.dateId??i}),Ve({format:t,period:r?.def.dateId??i},{close:()=>{},inPanel:!0})]}))]}))},t.id)})}),De.length>0&&(0,N.jsxs)(ge,{"aria-label":`pending Sprint rewards`,children:[(0,N.jsx)(`strong`,{children:`Rewards pending`}),(0,N.jsx)(`span`,{children:`Stored or used automatically when there’s room.`})]}),r]}),Be(),(0,N.jsx)(ee,{confirmLabel:`Replay`,onCancel:()=>Y(null),onConfirm:()=>{Pe(J.id),Y(null)},open:!!J,title:J?`Replay ${J.cadenceLabel} Sprint?`:``,children:J&&`Starts a new run lasting ${J.label}.`})]})},tt=D.aside`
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
`,nt=(0,N.jsxs)(tt,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,N.jsx)(`a`,{href:`https://tens.mohanpednekar.com/ios/`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · `,(0,N.jsx)(`a`,{href:`https://tens.mohanpednekar.com/android/`,target:`_blank`,rel:`noreferrer`,children:`Android planned`}),`.`]}),rt=({game:e,tabletSinglePage:t=!1,initialRunFormat:n=null})=>{let[r,i]=(0,A.useState)(()=>!!(n&&e.state.daily.runs[n])),[a,o]=(0,A.useState)(n),s=a??E.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,N.jsx)(l,{defaultId:s,enabled:t&&!r,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,N.jsxs)(O,{children:[(0,N.jsx)(v,{title:`Sprints`}),(0,N.jsx)(et,{initialRunFormat:n,actions:e.actions,state:e.state,onlineTimeMs:e.onlineTimeMs,afterSprints:nt,onPick:o,onRunViewChange:i})]})})};export{rt as default};