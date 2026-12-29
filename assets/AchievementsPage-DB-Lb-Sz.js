import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$t as t,Ai as n,Cn as r,Cr as i,Dn as a,En as o,G as s,J as c,K as l,On as u,Sn as d,Sr as f,Ti as p,Tn as m,W as h,Wn as g,X as _,Y as v,Z as y,bi as b,ga as x,ha as S,ji as C,ki as ee,kn as te,va as ne,wn as re,wr as w,ya as T}from"./index-D2n1vvKz.js";var E=e(T(),1),D=p(),ie=`tens2dkwebq7ylr3x.onion`,ae=S.div`
  background: linear-gradient(145deg, #1c122b, ${v.surface});
  border: 2px dotted ${v.accent};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${v.text};
  font-family: ${e=>e.theme.font.mono};
  margin: var(--tens-grouped-dark-page-gap, var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))))) auto calc(1.25rem + env(safe-area-inset-bottom));
  width: min(880px, calc(100% - 2rem));

  & > main {
    padding: 1rem 0.85rem;
    width: 100%;
  }
`,oe=S.button`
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
  &:focus-visible { outline: 2px solid ${v.accent}; }
  color: ${v.textFaint};
  font-size: 0.75rem;
`,se=S.span`
  color: ${v.text};
  font-size: 0.75rem;
`,ce=S.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,le=S.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,ue=S.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,de=S.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,fe=S(h)`
  gap: 0.4rem;
`,pe=S(h)`
  gap: 0.35rem;
`,me=S.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,he=S.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ge=S.span`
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
`,_e=S.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,O=S.button`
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
`,ve=S(O)`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  min-height: 2.75rem;
  width: 100%;
`,ye=S.span`
  min-width: 0;
  overflow-wrap: anywhere;
`,be=S.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,xe=S.div`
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
`,k=S.span`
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
`,Se=S.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,A=S.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,j=S(A)`
  border-top: 1px solid currentColor;
  margin-top: 0.15rem;
  padding-top: 0.2rem;
  font-weight: 600;
`,M=S.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,Ce=S(M)`
  margin-left: 0.5em;
`,N={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},P=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>{let o=e===`reward`;return(0,D.jsxs)(o?j:A,{$oneLine:!t,$tone:o?n?`good`:`text`:void 0,role:o?`group`:void 0,"aria-label":r,style:i,children:[(0,D.jsx)(M,{"aria-hidden":o||void 0,"aria-label":o?void 0:N[e].label,role:o?void 0:`img`,children:N[e].glyph}),a]})},F={earned:`✓`,open:`○`,hidden:`🔒`},we=S(M)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,Te=({state:e})=>(0,D.jsx)(we,{$earned:e===`earned`,"aria-hidden":`true`,children:F[e]}),Ee=S.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,De=S.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Oe=S(O)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,ke=S.span`
  color: ${e=>e.theme.color.textMuted};
`,Ae=S.span`
  color: ${e=>e.theme.color.good};
  font-weight: 600;
`,je=S.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,Me=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&i(e,r.id)),Ne=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),I=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},L=e=>e>5?10:14,Pe=S.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${L(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Fe=S.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Ie=S.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Le=S.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Re=S(O)`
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
`,ze=S.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,R=S.span`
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
`,z=S.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,B=(e,t,n)=>{let r=m(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},Be=e=>{let t=[],n={};return e.forEach(e=>{let r=C[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Ve=3,He=(e,t)=>t.filter(t=>!t.secret&&!i(e,t.id)&&w(e,t)).map(t=>({def:t,progress:m(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Ve),V=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!i(t,e.id)),a=e.levels.filter(e=>i(t,e.id)).length;return(0,D.jsx)(Pe,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${a} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,D.jsx)(Ie,{$state:i(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},H=S.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,U=S.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,W=S.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,Ue=S.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,G=({def:e,onOpenManual:t})=>(0,D.jsx)(b,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),We=({def:e,state:t,groupName:n,manualOpen:a,onOpenManual:s})=>{let c=i(t,e.id),l=c?null:B(t,e,!1),u=o(e);return(0,D.jsxs)(H,{"aria-label":`${e.name} details`,children:[(0,D.jsxs)(U,{$earned:c,children:[c?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,D.jsx)(P,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:I(r(e),l,e.progressLabel)}),u&&(0,D.jsx)(P,{earned:c,full:!0,kind:`reward`,label:`${e.name} reward ${c?`earned`:`pending`}`,children:u}),e.details&&a&&(0,D.jsx)(G,{def:e,onOpenManual:s})]})},Ge=({entry:e,state:t,sharedBonus:n,sharedText:a,manualOpen:s,onOpenManual:c})=>{let l=e.levels.filter(e=>i(t,e.id)).length;return(0,D.jsxs)(H,{"aria-label":`${e.name} details`,children:[(0,D.jsxs)(U,{$earned:l===e.levels.length,children:[l,`/`,e.levels.length,` levels`]}),(0,D.jsx)(V,{entry:e,state:t}),e.levels.map((a,l)=>{let u=i(t,a.id),d=w(t,a),f=u?null:B(t,a,!1),p=!n&&o(a);return(0,D.jsxs)(W,{"aria-label":`${e.name} level ${l+1} ${d?u?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,D.jsxs)(Ue,{children:[(0,D.jsx)(Te,{state:d?u?`earned`:`open`:`hidden`}),(0,D.jsxs)(`strong`,{children:[l+1,`. `,a.name]})]}),d&&(0,D.jsx)(P,{full:!0,kind:`requirement`,label:`${a.name} requirement`,children:I(r(a),f,a.progressLabel)}),d&&p&&(0,D.jsx)(P,{earned:u,full:!0,kind:`reward`,label:`${a.name} reward ${u?`earned`:`pending`}`,children:p}),d&&a.details&&s&&(0,D.jsx)(G,{def:a,onOpenManual:c})]},a.id)}),n&&(0,D.jsxs)(P,{earned:l>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,a]})]})},Ke=({onChange:e})=>{let t=c(),n=(0,E.useRef)(e);return n.current=e,(0,E.useLayoutEffect)(()=>{n.current(t)},[t]),null},K=({game:e,onOpenManual:c,onOpenLeak:p,darkWeb:m=!1,tabletSinglePage:h=!1})=>{let{state:v,actions:b}=e,[S,T]=(0,E.useState)({}),j=(0,E.useRef)({}),[M,N]=(0,E.useState)({}),[F,we]=(0,E.useState)(null),L=(0,E.useRef)(null);(0,E.useLayoutEffect)(()=>{if(!F)return;let e=C[F.id],t=L.current?.querySelector(`[data-achievement-target="${F.id}"]`)??(e&&L.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[F]);let Pe=e=>{let t=C[e.id];T(t=>({...t,[e.group]:!0})),N(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),we({id:e.id})},[Ie,Ve]=(0,E.useState)(!1),H=(e,t)=>e(e=>({...e,[t]:!e[t]})),U=(0,E.useRef)(!1),W=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!M[e]&&(b?.recordTitleDescriptionOpened?.(),m&&t&&p?.(e)),N(t=>!n||!U.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>C[e])),[e]:!0})},Ue=(e,t=!1)=>{M[e]||(b?.recordTitleDescriptionOpened?.(),m&&t&&p?.(e)),H(N,e)},G=ne(),K=!!c&&f(v,t[`achievements section`]),qe=new Set(g(v)),q=n.map(e=>({...e,members:ee.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===m).filter(e=>!e.reveal||f(v,e.reveal)||e.members.some(e=>w(v,e))),J=m?q.reduce((e,t)=>e+t.members.length,0):0,Y=m?q.reduce((e,t)=>e+t.members.filter(e=>i(v,e.id)).length,0):0,X=He(v,q.flatMap(e=>e.members)),Z=te(v),Je=q.reduce((e,t)=>e+d(v,t.id).bonus,0),Q=q.reduce((e,t)=>e+d(v,t.id).total,0),Ye=(0,D.jsxs)(ce,{ref:L,children:[m?(0,D.jsxs)(le,{children:[(0,D.jsxs)(y,{title:`Dark web`,children:[(0,D.jsx)(oe,{type:`button`,onClick:()=>{b?.recordEasterEgg?.(`darkWebAddressTapped`),Ve(!0)},children:ie}),(0,D.jsx)(se,{role:`status`,children:Ie?`404 · Address not found.`:``}),(0,D.jsxs)(ue,{"aria-label":`secrets ${Y} of ${J}`,children:[Y,`/`,J,` leaks`]})]}),(0,D.jsx)(R,{$percent:J>0?Math.round(Y/J*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,D.jsxs)(le,{children:[(0,D.jsx)(y,{title:`Achievements`,children:(0,D.jsxs)(ue,{children:[(0,D.jsxs)(`span`,{"aria-label":`total stars ${Z} of ${Q}${Je>0?`, including ${Je} bonus`:``}`,children:[Z,`/`,Q,` stars`]}),` · `,(0,D.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((re(v)-1)*100),`%`]})]})}),(0,D.jsx)(R,{$percent:Q>0?Math.round(Z/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),X.length>0&&(0,D.jsxs)(fe,{"aria-label":`up next`,children:[(0,D.jsx)(he,{children:`Up next`}),X.map(({def:e,current:t,target:n})=>(0,D.jsxs)(Re,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Pe(e),type:`button`,children:[(0,D.jsxs)(ze,{children:[(0,D.jsx)(`strong`,{children:e.name}),(0,D.jsxs)(z,{$color:G.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,D.jsx)(be,{"aria-hidden":`true`,children:`›`})]})]}),(0,D.jsx)(R,{$percent:Math.round(t/n*100)}),(0,D.jsx)(P,{kind:`requirement`,label:`${e.name} up next details`,children:a(e)})]},e.id))]}),(0,D.jsx)(de,{"aria-label":`achievements page`,children:q.map(e=>{let t=e.members.filter(e=>i(v,e.id)).length,n=qe.has(e.id),l=d(v,e.id),f=Be(e.members),p=f.length===1&&f[0].levels?f[0]:null;j.current[e.id]??=t>0&&!n;let h=m||(S[e.id]??j.current[e.id]),g=n&&!h?null:[...e.members].reverse().find(e=>i(v,e.id)),_=`${t}/${e.members.length}${n&&l.bonus>0?` · +${l.bonus} star${l.bonus===1?``:`s`}`:``}`;return(0,D.jsxs)(pe,{"aria-label":`${e.name} achievement group`,children:[!m&&(0,D.jsx)(me,{children:(0,D.jsxs)(ve,{"aria-expanded":h,"aria-label":`${e.name}${g?` · ${g.name}`:``} · ${_} group`,onClick:()=>T(t=>({...t,[e.id]:!h})),type:`button`,children:[(0,D.jsx)(ye,{children:e.name}),(0,D.jsxs)(ge,{children:[g&&(0,D.jsx)(_e,{"aria-label":`${e.name} latest ${g.name}`,children:g.name}),g&&(0,D.jsx)(`span`,{children:`\xA0·\xA0`}),(0,D.jsx)(z,{$color:n?G.color.good:G.color.textMuted,"aria-label":`${e.name} ${t} of ${e.members.length} earned${n?`, group complete`:``}`,style:{fontSize:`inherit`},children:_}),(0,D.jsx)(be,{$open:h,"aria-hidden":`true`,children:`›`})]})]})}),!h&&t>0&&(0,D.jsx)(R,{$percent:Math.round(t/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),h&&f.map(t=>{if(t.levels){let n=t.levels.filter(e=>i(v,e.id)).length,l=t.levels.length,d=n===l,f=t.levels.find(e=>!i(v,e.id)),m=w(v,f),h=[...t.levels].reverse().find(e=>i(v,e.id))??t.levels[0],g=p?f?`Next: ${f.name}`:`All ${l} levels`:h.name,_=!p&&f&&f!==h?`Next: ${f.name}`:!p&&f?`Next`:``,y=f&&m?I(a(f),B(v,f,!1)):``,b=f&&(y||_!==`Next`)?[_,y].filter(Boolean).join(_===`Next`?`: `:` · `):null,x=u(t.levels[0])&&t.levels.every(e=>u(e)===u(t.levels[0]))?t.levels[0]:null,S=x&&(t.levels.every(e=>o(e)===o(x))?o(x):u(x)),C=d?x?[`Each level: ${u(x)}`]:Ne(t.levels.filter((e,n)=>!Me(v,t.levels,n)).map(u).filter(Boolean)):[];return(0,D.jsx)(s,{id:t.key,onOpenChange:W(t.key),open:!!M[t.key],title:p?e.name:t.name,children:e=>{let s=!e.wide&&e.open;return(0,D.jsxs)(xe,{$selected:e.wide&&e.open,"aria-label":`${t.name} achievement level ${n} of ${l}`,children:[(0,D.jsx)(k,{$earned:d,"aria-hidden":`true`,children:d?`✓`:p?n:`○`}),(0,D.jsxs)(Se,{$earned:n>0,style:{flex:1,minWidth:0},children:[(0,D.jsxs)(Le,{children:[(0,D.jsx)(`span`,{style:{minWidth:0},children:(0,D.jsx)(O,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${g}, ${t.name} details`,"data-achievement-series":t.key,onClick:e.toggle,type:`button`,children:(0,D.jsx)(`strong`,{children:g})})}),(0,D.jsxs)(Fe,{children:[!s&&(0,D.jsx)(V,{compact:!0,entry:t,state:v}),!p&&!d&&(0,D.jsxs)(z,{$color:G.color.textMuted,children:[n,`/`,l]})]})]}),s&&(0,D.jsx)(V,{entry:t,state:v}),!s&&b&&(0,D.jsx)(P,{kind:`requirement`,label:`${t.name} next requirement`,children:b}),!s&&C.length>0&&(0,D.jsx)(P,{earned:!0,kind:`reward`,label:`${t.name} reward`,children:C.join(`, `)}),s&&t.levels.map((e,n)=>{let s=i(v,e.id),l=w(v,e),d=!!M[e.id],f=l?s?`earned`:`open`:`hidden`,p=s?null:B(v,e,!1),m=!x&&(d||!Me(v,t.levels,n));return(0,D.jsxs)(Ee,{"aria-label":`${t.name} level ${n+1} ${l?s?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,D.jsx)(De,{children:(0,D.jsxs)(A,{$oneLine:!0,style:{color:G.color.text,minWidth:0},children:[(0,D.jsx)(Te,{state:f}),l?(0,D.jsxs)(O,{"data-achievement-target":e.id,"aria-expanded":d,"aria-label":`${e.name} details`,onClick:()=>Ue(e.id),type:`button`,children:[n+1,`. `,e.name]}):`${n+1}. ${e.name}`,l&&e.details&&K&&(0,D.jsx)(Oe,{"aria-label":`${e.name} in the Manual`,onClick:()=>c(e.id),type:`button`,children:`ⓘ`}),l&&!d&&(!s||!u(e))&&(0,D.jsxs)(ke,{children:[(0,D.jsx)(Ce,{"aria-label":`requirement`,role:`img`,children:`◎`}),I(a(e),p,e.progressLabel)]}),l&&!d&&s&&m&&u(e)&&(0,D.jsxs)(Ae,{role:`group`,"aria-label":`${e.name} reward earned`,children:[(0,D.jsx)(Ce,{"aria-hidden":`true`,children:`🎁`}),u(e)]})]})}),l&&d&&(0,D.jsxs)(je,{children:[(0,D.jsx)(P,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:I(r(e),p,e.progressLabel)}),o(e)&&(0,D.jsx)(P,{earned:s,full:!0,kind:`reward`,label:`${e.name} reward ${s?`earned`:`pending`}`,children:o(e)})]})]},e.id)}),s&&x&&(0,D.jsxs)(P,{earned:n>0,full:!0,kind:`reward`,label:`${t.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,S]})]}),e.wide&&e.render((0,D.jsx)(Ge,{entry:t,manualOpen:K,onOpenManual:c,sharedBonus:x,sharedText:S,state:v}))]})}},t.key)}let{def:n}=t,l=i(v,n.id),d=n.secret&&!l,f=!d&&!w(v,n),h=(t=null)=>{let i=!t?.wide&&!!t?.open,s=d||f||l?null:B(v,n,!1),p=d?`???`:n.name,h=d||f?null:i?o(n):u(n),g=d||f||l&&!i&&h?``:I(i?r(n):a(n),s,n.progressLabel),_=h&&(l||i);return(0,D.jsxs)(xe,{$selected:!!(t?.wide&&t.open),"aria-label":`${p} achievement ${l?`earned`:`not yet earned`}`,children:[l?(0,D.jsx)(k,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):f?(0,D.jsx)(k,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,D.jsx)(k,{"aria-hidden":`true`,children:d?`?`:`○`}),(0,D.jsxs)(Se,{$earned:l,style:{flex:1,minWidth:0},children:[d||f?(0,D.jsx)(`strong`,{children:p}):(0,D.jsxs)(`span`,{children:[(0,D.jsx)(O,{"data-achievement-target":n.id,"aria-controls":t.controls,"aria-expanded":t.open,"aria-label":`${n.name} details`,onClick:t.toggle,type:`button`,children:(0,D.jsx)(`strong`,{children:p})}),n.details&&K&&(0,D.jsx)(Oe,{"aria-label":`${n.name} in the Manual`,onClick:()=>c(n.id),type:`button`,children:`ⓘ`})]}),g&&(0,D.jsx)(P,{full:i,kind:`requirement`,label:`${n.name} requirement`,children:g}),_&&(0,D.jsx)(P,{earned:l,full:i||m,kind:`reward`,label:`${n.name} reward ${l?`earned`:`pending`}`,children:h})]}),t?.wide&&t.render((0,D.jsx)(We,{def:n,groupName:e.name,manualOpen:K,onOpenManual:c,state:v}))]})};return d||f?(0,D.jsx)(E.Fragment,{children:h()},n.id):(0,D.jsx)(s,{id:n.id,onOpenChange:W(n.id,l),open:!!M[n.id],title:n.name,children:h},n.id)})]},e.id)})})]});if(m)return(0,D.jsx)(x,{theme:_,children:(0,D.jsx)(ae,{"data-dark-web-frame":!0,children:Ye})});let $=X[0]&&(C[X[0].def.id]?.id??X[0].def.id),Xe=X[0]?.def.group;return(0,D.jsxs)(l,{defaultId:$??null,enabled:h,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,D.jsx)(Ke,{onChange:e=>{U.current=e,e&&$&&S[Xe]!==!1&&(Object.entries(M).some(([e,t])=>t&&!C[e])||(T(e=>Xe in e?e:{...e,[Xe]:!0}),N(e=>({...e,[$]:!0}))))}}),Ye]})};export{ie as DARK_WEB_ADDRESS,K as default};