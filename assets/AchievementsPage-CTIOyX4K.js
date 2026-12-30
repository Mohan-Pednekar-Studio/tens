import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$t as t,Ai as n,Ca as r,Cn as i,Dn as a,Dr as o,En as s,Fi as c,G as l,Ii as u,J as d,K as f,On as p,Or as m,Pi as h,Sa as g,Sn as _,Ti as v,Tn as y,W as b,Wn as x,X as S,Y as C,Z as ee,ba as te,kn as ne,kr as w,wn as re,ya as T}from"./index-CuoMMDE7.js";var E=e(r(),1),D=n(),ie=`tens2dkwebq7ylr3x.onion`,ae=T.div`
  background: linear-gradient(145deg, #1c122b, ${C.surface});
  border: 2px dotted ${C.accent};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${C.text};
  font-family: ${e=>e.theme.font.mono};
  margin: var(--tens-grouped-dark-page-gap, var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))))) auto calc(1.25rem + env(safe-area-inset-bottom));
  width: min(880px, calc(100% - 2rem));

  & > main {
    padding: 1rem 0.85rem;
    width: 100%;
  }
`,oe=T.button`
  background: none;
  border: 0;
  cursor: pointer;
  font: inherit;
  min-height: 44px;
  max-width: 100%;
  overflow-wrap: anywhere;
  padding: 0 0.5rem;
  text-decoration: underline dotted;
  text-underline-offset: 0.2em;
  &:focus-visible { outline: 2px solid ${C.accent}; }
  color: ${C.textFaint};
  font-size: 0.75rem;
`,se=T.span`
  color: ${C.text};
  font-size: 0.75rem;
`,ce=T.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,le=T.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,ue=T.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,de=T.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,fe=T(b)`
  gap: 0.4rem;
`,pe=T(b)`
  gap: 0.35rem;
`,me=T.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,he=T.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ge=T.span`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-family: ${e=>e.theme.font.body};
  font-size: 0.82rem;
  font-weight: 400;
  justify-content: flex-end;
  letter-spacing: 0;
  min-width: 0;
  text-transform: none;
  white-space: nowrap;

  & > * {
    flex-shrink: 0;
  }
`,_e=T.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,O=T.button`
  background: none;
  border: 0;
  color: inherit;
  cursor: pointer;
  font: inherit;
  letter-spacing: inherit;
  min-height: 1.5rem;
  min-width: 1.5rem;
  padding: 0;
  text-align: left;
  text-transform: inherit;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,ve=T(O)`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  min-height: 2.75rem;
  width: 100%;
`,ye=T.span`
  min-width: 0;
  overflow-wrap: anywhere;
`,be=T.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,xe=T.div`
  align-items: flex-start;
  display: flex;
  gap: 0.65rem;
  justify-content: space-between;
  padding: 0.5rem 0;
  /* The row whose details show in the side panel (wide iPad). */
  ${e=>e.$selected&&`box-shadow: inset 3px 0 0 ${e.theme.color.accent}; margin-left: -0.6rem; padding-left: 0.6rem;`}

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,k=T.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,Se=T.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,A=T.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,j=T(A)`
  border-top: 1px solid currentColor;
  margin-top: 0.15rem;
  padding-top: 0.2rem;
  font-weight: 600;
`,M=T.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,Ce=T(M)`
  margin-left: 0.5em;
`,N={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},P=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>{let o=e===`reward`;return(0,D.jsxs)(o?j:A,{$oneLine:!t,$tone:o?n?`good`:`text`:void 0,role:o?`group`:void 0,"aria-label":r,style:i,children:[(0,D.jsx)(M,{"aria-hidden":o||void 0,"aria-label":o?void 0:N[e].label,role:o?void 0:`img`,children:N[e].glyph}),a]})},F={earned:`✓`,open:`○`,hidden:`🔒`},we=T(M)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,Te=({state:e})=>(0,D.jsx)(we,{$earned:e===`earned`,"aria-hidden":`true`,children:F[e]}),Ee=T.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,De=T.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Oe=T(O)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,ke=T.span`
  color: ${e=>e.theme.color.textMuted};
`,Ae=T.span`
  color: ${e=>e.theme.color.good};
  font-weight: 600;
`,je=T.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,Me=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&m(e,r.id)),Ne=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),I=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},L=e=>e>5?10:14,Pe=T.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${L(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Fe=T.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Ie=T.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Le=T.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Re=T(O)`
  align-items: stretch;
  color: ${e=>e.theme.color.text};
  display: flex;
  min-height: 44px;
  min-width: 0;
  width: 100%;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    margin-top: 0.45rem;
  }
`,ze=T.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,R=T.span`
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
  overflow: hidden;

  &::after {
    background: ${e=>e.theme.color[e.$tone??`accent`]};
    content: '';
    display: block;
    height: 100%;
    width: ${e=>e.$percent}%;
  }
`,z=T.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,B=(e,t,n)=>{let r=y(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},Be=e=>{let t=[],n={};return e.forEach(e=>{let r=u[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Ve=3,He=(e,t)=>t.filter(t=>!t.secret&&!m(e,t.id)&&w(e,t)).map(t=>({def:t,progress:y(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Ve),V=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!m(t,e.id)),i=e.levels.filter(e=>m(t,e.id)).length;return(0,D.jsx)(Pe,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,D.jsx)(Ie,{$state:m(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},H=T.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,U=T.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,W=T.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,Ue=T.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,G=({def:e,onOpenManual:t})=>(0,D.jsx)(v,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),We=({def:e,state:t,groupName:n,manualOpen:r,onOpenManual:a})=>{let o=m(t,e.id),c=o?null:B(t,e,!1),l=s(e);return(0,D.jsxs)(H,{"aria-label":`${e.name} details`,children:[(0,D.jsxs)(U,{$earned:o,children:[o?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,D.jsx)(P,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:I(i(e),c,e.progressLabel)}),l&&(0,D.jsx)(P,{earned:o,full:!0,kind:`reward`,label:`${e.name} reward ${o?`earned`:`pending`}`,children:l}),e.details&&r&&(0,D.jsx)(G,{def:e,onOpenManual:a})]})},Ge=({entry:e,state:t,sharedBonus:n,sharedText:r,manualOpen:a,onOpenManual:o})=>{let c=e.levels.filter(e=>m(t,e.id)).length;return(0,D.jsxs)(H,{"aria-label":`${e.name} details`,children:[(0,D.jsxs)(U,{$earned:c===e.levels.length,children:[c,`/`,e.levels.length,` levels`]}),(0,D.jsx)(V,{entry:e,state:t}),e.levels.map((r,c)=>{let l=m(t,r.id),u=w(t,r),d=l?null:B(t,r,!1),f=!n&&s(r);return(0,D.jsxs)(W,{"aria-label":`${e.name} level ${c+1} ${u?l?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,D.jsxs)(Ue,{children:[(0,D.jsx)(Te,{state:u?l?`earned`:`open`:`hidden`}),(0,D.jsxs)(`strong`,{children:[c+1,`. `,r.name]})]}),u&&(0,D.jsx)(P,{full:!0,kind:`requirement`,label:`${r.name} requirement`,children:I(i(r),d,r.progressLabel)}),u&&f&&(0,D.jsx)(P,{earned:l,full:!0,kind:`reward`,label:`${r.name} reward ${l?`earned`:`pending`}`,children:f}),u&&r.details&&a&&(0,D.jsx)(G,{def:r,onOpenManual:o})]},r.id)}),n&&(0,D.jsxs)(P,{earned:c>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,r]})]})},Ke=({onChange:e})=>{let t=d(),n=(0,E.useRef)(e);return n.current=e,(0,E.useLayoutEffect)(()=>{n.current(t)},[t]),null},K=({game:e,onOpenManual:n,onOpenLeak:r,darkWeb:d=!1,tabletSinglePage:v=!1})=>{let{state:y,actions:b}=e,[C,T]=(0,E.useState)({}),j=(0,E.useRef)({}),[M,N]=(0,E.useState)({}),[F,we]=(0,E.useState)(null),L=(0,E.useRef)(null);(0,E.useLayoutEffect)(()=>{if(!F)return;let e=u[F.id],t=L.current?.querySelector(`[data-achievement-target="${F.id}"]`)??(e&&L.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[F]);let Pe=e=>{let t=u[e.id];T(t=>({...t,[e.group]:!0})),N(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),we({id:e.id})},[Ie,Ve]=(0,E.useState)(!1),H=(e,t)=>e(e=>({...e,[t]:!e[t]})),U=(0,E.useRef)(!1),W=(e,t=!1)=>(n,{byPlayer:i})=>{n&&i&&!M[e]&&(b?.recordTitleDescriptionOpened?.(),d&&t&&r?.(e)),N(t=>!n||!U.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>u[e])),[e]:!0})},Ue=(e,t=!1)=>{M[e]||(b?.recordTitleDescriptionOpened?.(),d&&t&&r?.(e)),H(N,e)},G=g(),K=!!n&&o(y,t[`achievements section`]),qe=new Set(x(y)),q=c.map(e=>({...e,members:h.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===d).filter(e=>!e.reveal||o(y,e.reveal)||e.members.some(e=>w(y,e))),J=d?q.reduce((e,t)=>e+t.members.length,0):0,Y=d?q.reduce((e,t)=>e+t.members.filter(e=>m(y,e.id)).length,0):0,X=He(y,q.flatMap(e=>e.members)),Z=ne(y),Je=q.reduce((e,t)=>e+_(y,t.id).bonus,0),Q=q.reduce((e,t)=>e+_(y,t.id).total,0),Ye=(0,D.jsxs)(ce,{ref:L,children:[d?(0,D.jsxs)(le,{children:[(0,D.jsxs)(ee,{title:`Dark web`,children:[(0,D.jsx)(oe,{type:`button`,onClick:()=>{b?.recordEasterEgg?.(`darkWebAddressTapped`),Ve(!0)},children:ie}),(0,D.jsx)(se,{role:`status`,children:Ie?`404 · Address not found.`:``}),(0,D.jsxs)(ue,{"aria-label":`secrets ${Y} of ${J}`,children:[Y,`/`,J,` leaks`]})]}),(0,D.jsx)(R,{$percent:J>0?Math.round(Y/J*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,D.jsxs)(le,{children:[(0,D.jsx)(ee,{title:`Achievements`,children:(0,D.jsxs)(ue,{children:[(0,D.jsxs)(`span`,{"aria-label":`total stars ${Z} of ${Q}${Je>0?`, including ${Je} bonus`:``}`,children:[Z,`/`,Q,` stars`]}),` · `,(0,D.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((re(y)-1)*100),`%`]})]})}),(0,D.jsx)(R,{$percent:Q>0?Math.round(Z/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),X.length>0&&(0,D.jsxs)(fe,{"aria-label":`up next`,children:[(0,D.jsx)(he,{children:`Up next`}),X.map(({def:e,current:t,target:n})=>(0,D.jsxs)(Re,{onClick:()=>Pe(e),type:`button`,children:[(0,D.jsxs)(ze,{children:[(0,D.jsx)(`strong`,{children:e.name}),(0,D.jsxs)(z,{$color:G.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,D.jsx)(be,{"aria-hidden":`true`,children:`›`})]})]}),(0,D.jsx)(R,{$percent:Math.round(t/n*100)}),(0,D.jsx)(P,{kind:`requirement`,label:`${e.name} up next details`,children:a(e)})]},e.id))]}),(0,D.jsx)(de,{"aria-label":`achievements page`,children:q.map(e=>{let t=e.members.filter(e=>m(y,e.id)).length,r=qe.has(e.id),o=_(y,e.id),c=Be(e.members),u=c.length===1&&c[0].levels?c[0]:null;j.current[e.id]??=t>0&&!r;let f=d||(C[e.id]??j.current[e.id]),h=r&&!f?null:[...e.members].reverse().find(e=>m(y,e.id)),g=`${t}/${e.members.length}${r&&o.bonus>0?` · +${o.bonus} star${o.bonus===1?``:`s`}`:``}`;return(0,D.jsxs)(pe,{"aria-label":`${e.name} achievement group`,children:[!d&&(0,D.jsx)(me,{children:(0,D.jsxs)(ve,{"aria-expanded":f,onClick:()=>T(t=>({...t,[e.id]:!f})),type:`button`,children:[(0,D.jsx)(ye,{children:e.name}),(0,D.jsxs)(ge,{children:[h&&(0,D.jsx)(_e,{children:h.name}),h&&(0,D.jsx)(`span`,{children:`\xA0·\xA0`}),(0,D.jsx)(z,{$color:r?G.color.good:G.color.textMuted,style:{fontSize:`inherit`},children:g}),(0,D.jsx)(be,{$open:f,"aria-hidden":`true`,children:`›`})]})]})}),!f&&t>0&&(0,D.jsx)(R,{$percent:Math.round(t/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),f&&c.map(t=>{if(t.levels){let r=t.levels.filter(e=>m(y,e.id)).length,o=t.levels.length,c=r===o,d=t.levels.find(e=>!m(y,e.id)),f=w(y,d),h=[...t.levels].reverse().find(e=>m(y,e.id))??t.levels[0],g=u?d?`Next: ${d.name}`:`All ${o} levels`:h.name,_=!u&&d&&d!==h?`Next: ${d.name}`:!u&&d?`Next`:``,v=d&&f?I(a(d),B(y,d,!1)):``,b=d&&(v||_!==`Next`)?[_,v].filter(Boolean).join(_===`Next`?`: `:` · `):null,x=p(t.levels[0])&&t.levels.every(e=>p(e)===p(t.levels[0]))?t.levels[0]:null,S=x&&(t.levels.every(e=>s(e)===s(x))?s(x):p(x)),C=c?x?[`Each level: ${p(x)}`]:Ne(t.levels.filter((e,n)=>!Me(y,t.levels,n)).map(p).filter(Boolean)):[];return(0,D.jsx)(l,{id:t.key,onOpenChange:W(t.key),open:!!M[t.key],title:u?e.name:t.name,children:e=>{let l=!e.wide&&e.open;return(0,D.jsxs)(xe,{$selected:e.wide&&e.open,"aria-label":`${t.name} achievement level ${r} of ${o}`,children:[(0,D.jsx)(k,{$earned:c,"aria-hidden":`true`,children:c?`✓`:u?r:`○`}),(0,D.jsxs)(Se,{$earned:r>0,style:{flex:1,minWidth:0},children:[(0,D.jsxs)(Le,{children:[(0,D.jsx)(`span`,{style:{minWidth:0},children:(0,D.jsx)(O,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${g}, ${t.name} details`,"data-achievement-series":t.key,onClick:e.toggle,type:`button`,children:(0,D.jsx)(`strong`,{children:g})})}),(0,D.jsxs)(Fe,{children:[!l&&(0,D.jsx)(V,{compact:!0,entry:t,state:y}),!u&&!c&&(0,D.jsxs)(z,{$color:G.color.textMuted,children:[r,`/`,o]})]})]}),l&&(0,D.jsx)(V,{entry:t,state:y}),!l&&b&&(0,D.jsx)(P,{kind:`requirement`,label:`${t.name} next requirement`,children:b}),!l&&C.length>0&&(0,D.jsx)(P,{earned:!0,kind:`reward`,label:`${t.name} reward`,children:C.join(`, `)}),l&&t.levels.map((e,r)=>{let o=m(y,e.id),c=w(y,e),l=!!M[e.id],u=c?o?`earned`:`open`:`hidden`,d=o?null:B(y,e,!1),f=!x&&(l||!Me(y,t.levels,r));return(0,D.jsxs)(Ee,{"aria-label":`${t.name} level ${r+1} ${c?o?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,D.jsx)(De,{children:(0,D.jsxs)(A,{$oneLine:!0,style:{color:G.color.text,minWidth:0},children:[(0,D.jsx)(Te,{state:u}),c?(0,D.jsxs)(O,{"data-achievement-target":e.id,"aria-expanded":l,"aria-label":`${e.name} details`,onClick:()=>Ue(e.id),type:`button`,children:[r+1,`. `,e.name]}):`${r+1}. ${e.name}`,c&&e.details&&K&&(0,D.jsx)(Oe,{"aria-label":`${e.name} in the Manual`,onClick:()=>n(e.id),type:`button`,children:`ⓘ`}),c&&!l&&(!o||!p(e))&&(0,D.jsxs)(ke,{children:[(0,D.jsx)(Ce,{"aria-label":`requirement`,role:`img`,children:`◎`}),I(a(e),d,e.progressLabel)]}),c&&!l&&o&&f&&p(e)&&(0,D.jsxs)(Ae,{role:`group`,"aria-label":`${e.name} reward earned`,children:[(0,D.jsx)(Ce,{"aria-hidden":`true`,children:`🎁`}),p(e)]})]})}),c&&l&&(0,D.jsxs)(je,{children:[(0,D.jsx)(P,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:I(i(e),d,e.progressLabel)}),s(e)&&(0,D.jsx)(P,{earned:o,full:!0,kind:`reward`,label:`${e.name} reward ${o?`earned`:`pending`}`,children:s(e)})]})]},e.id)}),l&&x&&(0,D.jsxs)(P,{earned:r>0,full:!0,kind:`reward`,label:`${t.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,S]})]}),e.wide&&e.render((0,D.jsx)(Ge,{entry:t,manualOpen:K,onOpenManual:n,sharedBonus:x,sharedText:S,state:y}))]})}},t.key)}let{def:r}=t,o=m(y,r.id),c=r.secret&&!o,f=!c&&!w(y,r),h=(t=null)=>{let l=!t?.wide&&!!t?.open,u=c||f||o?null:B(y,r,!1),m=c?`???`:r.name,h=c||f?null:l?s(r):p(r),g=c||f||o&&!l&&h?``:I(l?i(r):a(r),u,r.progressLabel),_=h&&(o||l);return(0,D.jsxs)(xe,{$selected:!!(t?.wide&&t.open),"aria-label":`${m} achievement ${o?`earned`:`not yet earned`}`,children:[o?(0,D.jsx)(k,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):f?(0,D.jsx)(k,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,D.jsx)(k,{"aria-hidden":`true`,children:c?`?`:`○`}),(0,D.jsxs)(Se,{$earned:o,style:{flex:1,minWidth:0},children:[c||f?(0,D.jsx)(`strong`,{children:m}):(0,D.jsxs)(`span`,{children:[(0,D.jsx)(O,{"data-achievement-target":r.id,"aria-controls":t.controls,"aria-expanded":t.open,"aria-label":`${r.name} details`,onClick:t.toggle,type:`button`,children:(0,D.jsx)(`strong`,{children:m})}),r.details&&K&&(0,D.jsx)(Oe,{"aria-label":`${r.name} in the Manual`,onClick:()=>n(r.id),type:`button`,children:`ⓘ`})]}),g&&(0,D.jsx)(P,{full:l,kind:`requirement`,label:`${r.name} requirement`,children:g}),_&&(0,D.jsx)(P,{earned:o,full:l||d,kind:`reward`,label:`${r.name} reward ${o?`earned`:`pending`}`,children:h})]}),t?.wide&&t.render((0,D.jsx)(We,{def:r,groupName:e.name,manualOpen:K,onOpenManual:n,state:y}))]})};return c||f?(0,D.jsx)(E.Fragment,{children:h()},r.id):(0,D.jsx)(l,{id:r.id,onOpenChange:W(r.id,o),open:!!M[r.id],title:r.name,children:h},r.id)})]},e.id)})})]});if(d)return(0,D.jsx)(te,{theme:S,children:(0,D.jsx)(ae,{"data-dark-web-frame":!0,children:Ye})});let $=X[0]&&(u[X[0].def.id]?.id??X[0].def.id),Xe=X[0]?.def.group;return(0,D.jsxs)(f,{defaultId:$??null,enabled:v,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,D.jsx)(Ke,{onChange:e=>{U.current=e,e&&$&&C[Xe]!==!1&&(Object.entries(M).some(([e,t])=>t&&!u[e])||(T(e=>Xe in e?e:{...e,[Xe]:!0}),N(e=>({...e,[$]:!0}))))}}),Ye]})};export{ie as DARK_WEB_ADDRESS,K as default};