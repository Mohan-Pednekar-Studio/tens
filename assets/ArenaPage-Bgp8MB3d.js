import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{At as t,Ct as n,Dt as r,Ei as i,Et as a,G as o,Gi as s,J as c,K as l,Mt as u,Nt as d,Ot as f,St as p,Tt as m,U as h,Ui as g,W as _,Z as v,_t as y,aa as b,bt as ee,c as te,ha as x,jt as S,kr as C,kt as w,s as T,si as E,vt as D,wt as ne,xi as O,xt as re,ya as k,yt as ie}from"./index-BuXO__W6.js";import{n as A}from"./ChallengesPage-BQqYl_Kz.js";import{t as j}from"./Switch-UpjbAab7.js";var M=e(k(),1),N=`tens_sprints_opened`,ae=()=>{try{let e=JSON.parse(localStorage.getItem(N)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},P=(e,t)=>{let n={...ae(),[e]:t};try{localStorage.setItem(N,JSON.stringify(n))}catch{}return n},F=i(),I=x.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,L=x.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,R=x.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,oe={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},se=x.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,ce=x.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,le=x.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,ue=x.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,de=x.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,fe=x(O)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,pe=x.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,me=x(L).attrs({as:`div`})`
  display: grid;
  gap: 0.25rem;
  justify-items: start;
  margin: 0.6rem 0 0;
  font-size: clamp(0.8rem, 3.5vw, 0.9rem);
  line-height: 1.25;
  overflow-wrap: anywhere;
`,he=e=>`${Math.round(e*100)}%`,ge={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},_e={"10m":`good`,"1h":`info`,"10h":`violet`},z=(e,t)=>e.color[_e[t]]??e.color.accent,ve=x(_)`
  border-left: 3px solid ${e=>z(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,ye=x.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,be=x.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,xe=x.span`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,B=x.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Se=x(B)`
  margin-inline-start: auto;
  white-space: nowrap;
`,V=x.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,Ce=x(V).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,we=x(B).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,Te=x.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,H=x.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,Ee=x.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,U=x.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,W=x.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,De=x(W)`
  margin-inline-start: auto;
`,G=x(O)`
  min-height: 2.75rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,Oe=x(O)`
  min-height: 2.75rem;
  padding: 0 0.75em;
`,K=x(O)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
  min-width: 2.75rem;
  padding: 0 0.7em;
`,ke=x.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 6px;
  overflow: hidden;

  > span {
    background: ${e=>z(e.theme,e.$formatId)};
    display: block;
    height: 100%;
    width: ${e=>e.$percent}%;
  }
`,q=x.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,J=x.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,Y=x(O)`
  align-self: start;
  min-height: 2.75rem;
  padding-inline: ${e=>e.theme.space.sm};
`,Ae=x.div`
  display: flex;
  flex-direction: column;
`,je=x.section`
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
`,X=x.h2`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,Me=x.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,Ne=x.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,Pe=x(O)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Z=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},Fe=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Z(e)},Ie=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Le=x.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$global?2:5}, minmax(0, 1fr));
  gap: 0.3rem;
  margin-top: 0.65rem;

  > span:first-child {
    grid-column: 1 / -1;
  }
`,Re=x.button`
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
`,ze=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Ie.map(e=>{let i=y.filter(t=>t.group===e.id);return(0,F.jsxs)(Le,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,F.jsx)(q,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,F.jsxs)(Re,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,F.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,F.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,F.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},Be=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Ve(e);return(0,F.jsxs)(F.Fragment,{children:[i.length>0&&(0,F.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,F.jsx)($,{children:`Conditions`}),(0,F.jsx)(Te,{children:i.map(e=>(0,F.jsx)(H,{$tone:e.tone,children:e.text},e.text))})]}),(0,F.jsx)(ze,{def:e,isOn:t,onToggle:n})]})},Ve=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${E(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),He={won:`✓ Won`,expired:`Expired`},Ue=x.dialog`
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
`,We=x.div`
  background: ${e=>e.theme.color.surfaceRaised};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} 0;
`,Ge=x.h2`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Q=x.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,$=x(I).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ke=x(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,qe=({result:e})=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`strong`,{children:He[e.lastOutcome]??He.expired}),e.bestSeconds!=null&&` · best ${Z(e.bestSeconds)}`]}),Je=e=>Z(e.def.limitSeconds-e.simSeconds),Ye=e=>Math.round(f(e)*100),Xe=({format:e,def:n,period:r,current:i,reward:a,rewarded:o,now:s,result:c,run:l,autoPause:d,timePending:f=!1,inPanel:p=!1,onAutoPause:m,onClose:h,onStart:g,onRunAction:_,onToggle:v})=>{let y=(0,M.useRef)(null),b=(0,M.useRef)(null),ee=(0,M.useRef)(null),te=(0,M.useRef)(null),[x,C]=(0,M.useState)(null),[T,E]=(0,M.useState)(``),[D,O]=(0,M.useState)({}),re=!l&&i?w(r,e.id):{},k=e=>l?S(l.game,e):D[e]??re[e]??!1,ie=(e,t)=>{l?v(e,t):O(n=>({...n,[e]:t}))},A=!!(x&&l?.startedAt===x.startedAt),N=x?.kind===`restart`,ae=u(l,e.id,s),P=N?`Restart`:`Forfeit`;(0,M.useLayoutEffect)(()=>{if(p)return;let e=y.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),b.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[p]),(0,M.useLayoutEffect)(()=>{A&&ee.current?.focus()},[A]),(0,M.useLayoutEffect)(()=>{T&&te.current?.focus()},[T]);let I=()=>{A?(C(null),b.current.focus()):h()},L=()=>{let e=_(x);if(C(null),e)E(e);else if(p){b.current?.focus();let e=R.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},R=(0,M.useRef)(null);(0,M.useEffect)(()=>{let e=R.current;if(!p||!A||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),C(null),b.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[p,A]);let oe=p?{ref:R}:{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),I()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&I()},ref:y,role:`dialog`};return(0,F.jsxs)(p?We:Ue,{...oe,children:[(0,F.jsxs)(J,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(Ge,{$formatId:e.id,ref:b,tabIndex:-1,children:t(n).title}),(0,F.jsxs)(B,{children:[e.cadenceLabel,` Sprint · `,e.label,!i&&` · from ${r}`]})]}),!p&&(0,F.jsx)(Pe,{"aria-label":`Close Sprint details`,onClick:h,type:`button`,variant:`ghost`,children:`×`})]}),(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`Objective`}),(0,F.jsx)(V,{children:n.objective.label})]}),(i||l)&&(0,F.jsx)(Be,{def:n,formatId:e.id,isOn:k,onToggle:ie}),(a||i&&l)&&(0,F.jsxs)(Q,{children:[a&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)($,{children:`Reward`}),(0,F.jsxs)(`div`,{children:[o?`✓ `:``,a]})]}),i&&l&&(0,F.jsxs)(B,{children:[`Resets in `,Fe(ne(e.id,s)/1e3)]})]}),(0,F.jsx)(Q,{children:(0,F.jsxs)(pe,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,F.jsx)($,{children:`Auto-pause`}),(0,F.jsx)(j,{$on:d,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":d,onClick:()=>m(!d)})]})}),l?(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`This run`}),(0,F.jsx)(U,{children:(0,F.jsxs)(`strong`,{children:[ae?`Paused · `:``,Ye(l),`% · `,Je(l),` left`]})}),!i&&(0,F.jsx)(B,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),T&&(0,F.jsx)(q,{ref:te,role:`status`,tabIndex:-1,children:T}),A?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(`strong`,{children:[P,` this Sprint?`]}),(0,F.jsxs)(B,{children:[`This run’s progress is lost`,N?` and a fresh run starts.`:`.`]}),(0,F.jsxs)(W,{children:[(0,F.jsx)(G,{ref:ee,onClick:I,type:`button`,variant:`neutral`,children:`Cancel`}),(0,F.jsx)(G,{onClick:L,type:`button`,variant:N?`prestige`:`danger`,children:P})]})]}):(0,F.jsxs)(W,{children:[i&&(0,F.jsx)(K,{"aria-label":`restart sprint ${e.id}`,disabled:f,onClick:()=>C({kind:`restart`,startedAt:l.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,F.jsx)(K,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>C({kind:`forfeit`,startedAt:l.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,F.jsxs)(F.Fragment,{children:[c&&(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`Result`}),(0,F.jsx)(U,{$won:c.lastOutcome===`won`,children:(0,F.jsx)(qe,{result:c})})]}),i&&(0,F.jsxs)(Ke,{children:[(0,F.jsxs)(Ee,{children:[(0,F.jsxs)(B,{children:[`Resets in `,Fe(ne(e.id,s)/1e3)]}),(0,F.jsx)(G,{"aria-label":`${c?`replay`:`start`} sprint ${e.id}`,disabled:f,onClick:()=>g(D),type:`button`,variant:`prestige`,children:c?`↻ Replay`:`Start`})]}),(0,F.jsx)(B,{children:f?`Waiting for the new period.`:(0,F.jsxs)(F.Fragment,{children:[`Your timer starts when you tap `,c?`Replay`:`Start`,`.`]})})]})]})]})},Ze=({format:e,run:t,actions:n,onBack:r,onDetails:i})=>{let{setTrialViewing:a}=n,[o,s]=(0,M.useState)(!1),c=(0,M.useId)(),l=(0,M.useId)(),u=(0,M.useRef)(null),d=(0,M.useRef)(null),f=(0,M.useRef)(null),p=()=>{u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1)};(0,M.useLayoutEffect)(()=>{o&&d.current?.focus({preventScroll:!0})},[o]),(0,M.useEffect)(()=>{if(!o)return;let e=e=>{u.current?.contains(e.target)||f.current?.contains(e.target)||(u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1))},t=e=>{e.key===`Escape`&&(u.current?.contains(e.target)||f.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),f.current?.focus({preventScroll:!0}),s(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[o]),(0,M.useLayoutEffect)(()=>(a(e.id,!0),()=>a(e.id,!1)),[e.id,a]);let m=(t,r)=>n.dailyPlay(e.id,t,r),h=Ye(t),g=t.def.objective??{label:``,target:0},_=t.metrics?.[g.key]??0,v=Je(t),y=o?(0,F.jsxs)(je,{"aria-labelledby":l,"data-no-view-swipe":!0,id:c,ref:u,role:`dialog`,children:[(0,F.jsxs)(J,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(X,{$formatId:e.id,id:l,ref:d,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,F.jsx)(B,{children:e.label})]}),(0,F.jsx)(Pe,{"aria-label":`Close Sprint controls`,onClick:p,type:`button`,variant:`ghost`,children:`×`})]}),(0,F.jsxs)(Me,{children:[(0,F.jsx)(V,{children:g.label}),(0,F.jsxs)(B,{children:[`Now `,E(_),` · `,v,` left`]})]}),(0,F.jsx)(Be,{def:t.def,formatId:e.id,isOn:e=>S(t.game,e),onToggle:(e,t)=>m(`automation`,{key:e,enabled:t})}),(0,F.jsx)(Ne,{children:(0,F.jsx)(Oe,{"aria-label":`sprint ${e.id} details`,onClick:()=>{f.current?.focus({preventScroll:!0}),s(!1),i()},type:`button`,variant:`plain`,children:`Details`})})]}):null,b={state:t.game,goal:{percent:h,label:`${h}% · ${g.label}`,timeLeft:v,ariaLabel:`progress toward the sprint objective: ${g.label}`,panel:y,panelId:o?c:void 0,open:o,onToggle:()=>o?p():s(!0),triggerRef:f},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>m(`buyTier`,e),buyTickspeedMultiplier:e=>m(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>m(`clockSpeed`),scaleUp:()=>m(`scaleUp`),overclock:()=>m(`overclock`),consumeXpForLastTierTickspeed:e=>m(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,F.jsxs)(Ae,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,F.jsx)(Y,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,F.jsx)(te,{game:b})]})},Qe=(e,t,n)=>{let[r,i]=(0,M.useState)({});return(0,M.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-CNhjiJZj.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},$e=({formatId:e,period:t,onOpened:n})=>((0,M.useEffect)(()=>{n(e,t)},[e,t]),null),et=({state:e,actions:i,afterSprints:l,onPick:f,onRunViewChange:_,onlineTimeMs:v,initialRunFormat:y=null})=>{let[te,x]=(0,M.useState)(()=>Date.now()),S=v??te,w=()=>v??Date.now(),[E,O]=(0,M.useState)(()=>e.daily.runs[y]?y:null),k=Qe(a(`10m`,S),a(`1h`,S),a(`10h`,S)),[A,j]=(0,M.useState)(null);(0,M.useEffect)(()=>{if(v!==void 0)return;let e=window.setInterval(()=>x(Date.now()),1e3);return()=>window.clearInterval(e)},[v!==void 0]);let N=p(e,S),{streak:I,repair:L,run:pe}=N,_e=n(e,S,N),z=e=>`${e} Checkpoint${e===1?``:`s`} received`,V=C(e),Te=V?m(e):[],H=e.daily.checkpoints??0,W=(t,n)=>{if(ie[t]===`monthlySpeed`)return e.daily.rewarded?.[`${n}|${t}`]===!0?`🎁 1 Checkpoint`:`🎁 +${he(b)} Factory speed`;if(!V)return null;let i=e.daily.rewardTiers?.[`${n}|${t}`]??r(e,t);return`🎁 1 ${g[i-1]}`},K=E?e.daily.runs[E]:null,q=D.find(e=>e.id===E);(0,M.useLayoutEffect)(()=>{_?.(!!K)},[_,K]);let J=(0,M.useRef)(null),Y=e=>{f?.(e),J.current=e,O(e)},[Ae,je]=(0,M.useState)(ae),[X,Me]=(0,M.useState)(null),Ne=e=>{let t=v===void 0?i.dailyStart(e):i.dailyStart(e,{period:a(e,w())});(v===void 0||t!==!1)&&Y(e)},Pe=t=>{let n=e.daily.runs[t.id],r=n?.def.dateId??a(t.id,w());je(P(t.id,r)),j({format:t,period:r,def:n?.def}),f?.(t.id),J.current=t.id},Z=(t,n,r)=>{if(!n.wide){Pe(t);return}let i=e.daily.runs[t.id];je(P(t.id,i?.def.dateId??a(t.id,w()))),n.show(r)},Ie=(0,M.useRef)({}),Le=c(),Re=(0,M.useRef)(A);Re.current=A,(0,M.useEffect)(()=>{if(!Le)return;let e=Re.current?.format.id??J.current;J.current=null,e&&Ie.current[e]?.show(),j(null)},[Le]);let ze=(e,t)=>je(P(e,t)),Be=()=>A&&Ve(A,{close:()=>j(null)}),Ve=(t,{close:n,inPanel:r=!1})=>{let{format:o,period:s}=t,c=e.daily.runs[o.id],l=c?.def.dateId===s?c:null,u=s===a(o.id,S)&&!l?.pauseLocked,f=e.daily.results[s]?.[o.id];return(0,F.jsx)(Xe,{inPanel:r,autoPause:d(e,o.id),current:u,timePending:v!==void 0&&!T(o.id,S,s),def:l?.def??t.def??re(s,o.id),format:o,now:S,onAutoPause:e=>i.setTrialAutoPause(o.id,e),onClose:n,onRunAction:({kind:t,startedAt:r})=>{if(!l||l.startedAt!==r)return`This Sprint has already ended.`;if(t===`restart`&&!ee(e,o.id,w()))return x(w()),`This period ended. You can finish the Sprint or forfeit it.`;if(t===`restart`){let e=v===void 0?i.dailyRestart(o.id):i.dailyRestart(o.id,s);if(v!==void 0&&e===!1)return`Waiting for the current period to be confirmed.`}else i.dailyForfeit(o.id),E===o.id&&O(null);return n(),null},onToggle:(e,t)=>i.dailyPlay(o.id,`automation`,{key:e,enabled:t}),onStart:e=>{let t=a(o.id,w());if(t!==s){x(w()),r||j({format:o,period:t});return}let c=v!==void 0||Object.keys(e).length?i.dailyStart(o.id,{period:s,automations:e}):i.dailyStart(o.id);(v===void 0||c!==!1)&&(Y(o.id),n())},period:s,result:f,reward:W(o.id,s),rewarded:!!e.daily.rewarded?.[`${s}|${o.id}`],run:l},`${o.id}|${s}`)};return(0,F.jsxs)(`div`,{"aria-label":`sprints page`,children:[K?(0,F.jsx)(Ze,{actions:i,format:q,onBack:()=>O(null),onDetails:()=>Pe(q),run:K}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(R,{children:[(0,F.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${pe}/10 unbroken Dailies`,children:[`🔥 `,I,I>0?` (+${he(I*s)} speed)`:``]}),(H>0||L)&&(0,F.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${H} ${H===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,H,H>0?` (+${he(H*.02)} speed)`:``]})]}),(0,F.jsx)(se,{"aria-label":`Last 10 Daily Sprints`,children:_e.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=oe[t],o=`${e}: ${i}${n>0?` · ${z(n)}`:``}`;return(0,F.jsxs)(ce,{$tone:a,"aria-label":o,title:o,children:[(0,F.jsx)(le,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,F.jsx)(ue,{"aria-hidden":`true`,children:`📍`})]},e)})}),L&&(0,F.jsx)(de,{"aria-label":`sprint checkpoints`,children:(0,F.jsxs)(fe,{"aria-label":`repair ${L.dates.length} missed ${L.dates.length===1?`day`:`days`} for ${L.cost}`,title:H<L.cost?`Not enough Checkpoints`:void 0,disabled:H<L.cost,$pulse:H>=L.cost,onClick:()=>i.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,L.cost]})}),(0,F.jsx)(ye,{children:D.map(n=>{let r=e.daily.runs[n.id],i=a(n.id,S),s=e.daily.results[i]?.[n.id],c=!r&&!s&&W(n.id,i),l=r&&(r.pauseLocked||r.def.dateId!==i),d=u(r,n.id,S),f=d?`Resume`:`Continue`,p=r?Ye(r):0,m=!!(r||s),h=r?t(r.def):k[n.id]?.period===i?k[n.id]:null;return(0,F.jsx)(o,{id:n.id,title:`${n.cadenceLabel} Sprint`,children:e=>(Ie.current[n.id]=e,(0,F.jsxs)(ve,{$formatId:n.id,"aria-label":`sprint ${n.id}`,children:[(0,F.jsxs)(be,{children:[(0,F.jsx)(xe,{$formatId:n.id,children:n.cadenceLabel}),(0,F.jsxs)(B,{children:[`· `,ge[n.id]]}),(0,F.jsxs)(Se,{"aria-label":`sprint ${n.id} reset`,children:[`Resets in `,Fe(ne(n.id,S)/1e3)]})]}),(0,F.jsx)(Ce,{children:h?.title??`${n.cadenceLabel} Sprint`}),(0,F.jsx)(we,{children:h?.hook??n.style}),(0,F.jsxs)(Ee,{children:[(r||s||c)&&(0,F.jsx)(U,{$won:s?.lastOutcome===`won`&&!r,children:r?(0,F.jsxs)(F.Fragment,{children:[l&&(0,F.jsxs)(B,{children:[`From `,r.def.dateId,` · `]}),(0,F.jsxs)(`strong`,{children:[d?`Paused · `:``,p,`% · `,Je(r),` left`]})]}):s?(0,F.jsx)(qe,{result:s}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`strong`,{children:`Not started`}),(0,F.jsx)(`br`,{}),(0,F.jsx)(`span`,{"aria-label":`sprint ${n.id} reward`,style:{overflowWrap:`anywhere`},children:c})]})}),!r&&!s&&!c&&(0,F.jsx)(U,{children:`Not started`}),(0,F.jsxs)(De,{children:[m?(0,F.jsx)(Oe,{"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`sprint ${n.id} details`,onClick:t=>Z(n,e,t),type:`button`,variant:`plain`,children:`Details`}):(0,F.jsx)(G,{$pulse:Ae[n.id]!==i,"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`open sprint ${n.id}`,onClick:t=>Z(n,e,t),type:`button`,variant:`prestige`,children:`Open`}),!r&&s&&(0,F.jsx)(G,{"aria-label":`reattempt sprint ${n.id}`,disabled:v!==void 0&&!T(n.id,S,i),onClick:()=>n.cadence===`monthly`?Me(n):Ne(n.id),type:`button`,variant:`primary`,children:`↻ Replay`}),r&&(0,F.jsxs)(G,{"aria-label":`${f.toLowerCase()} sprint ${n.id}`,onClick:()=>Y(n.id),type:`button`,variant:`primary`,children:[`▶ `,f]})]})]}),r&&(0,F.jsx)(ke,{$formatId:n.id,$percent:p,"aria-label":`sprint ${n.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":p,role:`progressbar`,children:(0,F.jsx)(`span`,{})}),e.wide&&e.render((0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)($e,{formatId:n.id,onOpened:ze,period:r?.def.dateId??i}),Ve({format:n,period:r?.def.dateId??i},{close:()=>{},inPanel:!0})]}))]}))},n.id)})}),Te.length>0&&(0,F.jsxs)(me,{"aria-label":`pending Sprint rewards`,children:[(0,F.jsx)(`strong`,{children:`Rewards pending`}),(0,F.jsx)(`span`,{children:`Stored or used automatically when there’s room.`})]}),l]}),Be(),(0,F.jsx)(h,{confirmLabel:`Replay`,onCancel:()=>Me(null),onConfirm:()=>{Ne(X.id),Me(null)},open:!!X,title:X?`Replay ${X.cadenceLabel} Sprint?`:``,children:X&&`Starts a new run lasting ${X.label}.`})]})},tt=x.aside`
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
`,nt=(0,F.jsxs)(tt,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,F.jsx)(`a`,{href:`https://tens.mohanpednekar.com/ios/`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · `,(0,F.jsx)(`a`,{href:`https://tens.mohanpednekar.com/android/`,target:`_blank`,rel:`noreferrer`,children:`Android planned`}),`.`]}),rt=({game:e,tabletSinglePage:t=!1,initialRunFormat:n=null})=>{let[r,i]=(0,M.useState)(()=>!!(n&&e.state.daily.runs[n])),[a,o]=(0,M.useState)(n),s=a??D.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,F.jsx)(l,{defaultId:s,enabled:t&&!r,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,F.jsxs)(A,{children:[(0,F.jsx)(v,{title:`Sprints`}),(0,F.jsx)(et,{initialRunFormat:n,actions:e.actions,state:e.state,onlineTimeMs:e.onlineTimeMs,afterSprints:nt,onPick:o,onRunViewChange:i})]})})};export{rt as default};