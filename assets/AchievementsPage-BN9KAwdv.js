import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$t as t,Ai as n,Cn as r,Cr as i,Dn as a,Ei as o,En as s,G as c,J as l,K as u,Mi as d,On as f,Sn as p,Tn as m,Tr as h,W as g,Wn as _,X as v,Y as y,Z as b,ga as x,ha as S,ji as C,kn as ee,va as te,wn as ne,wr as w,xi as T,ya as E}from"./index-CeV8Z2JX.js";var D=e(E(),1),O=o(),re=`tens2dkwebq7ylr3x.onion`,ie=S.div`
  background: linear-gradient(145deg, #1c122b, ${y.surface});
  border: 2px dotted ${y.accent};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${y.text};
  font-family: ${e=>e.theme.font.mono};
  margin: var(--tens-grouped-dark-page-gap, var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))))) auto calc(1.25rem + env(safe-area-inset-bottom));
  width: min(880px, calc(100% - 2rem));

  & > main {
    padding: 1rem 0.85rem;
    width: 100%;
  }
`,ae=S.button`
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
  &:focus-visible { outline: 2px solid ${y.accent}; }
  color: ${y.textFaint};
  font-size: 0.75rem;
`,oe=S.span`
  color: ${y.text};
  font-size: 0.75rem;
`,se=S.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,ce=S.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,le=S.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,ue=S.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,de=S(g)`
  gap: 0.4rem;
`,fe=S(g)`
  gap: 0.35rem;
`,pe=S.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,me=S.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,he=S.span`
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
`,ge=S.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,k=S.button`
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
`,_e=S(k)`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  min-height: 2.75rem;
  width: 100%;
`,ve=S.span`
  min-width: 0;
  overflow-wrap: anywhere;
`,ye=S.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,be=S.div`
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
`,A=S.span`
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
`,xe=S.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,j=S.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,M=S(j)`
  border-top: 1px solid currentColor;
  margin-top: 0.15rem;
  padding-top: 0.2rem;
  font-weight: 600;
`,N=S.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,Se=S(N)`
  margin-left: 0.5em;
`,P={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},F=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>{let o=e===`reward`;return(0,O.jsxs)(o?M:j,{$oneLine:!t,$tone:o?n?`good`:`text`:void 0,role:o?`group`:void 0,"aria-label":r,style:i,children:[(0,O.jsx)(N,{"aria-hidden":o||void 0,"aria-label":o?void 0:P[e].label,role:o?void 0:`img`,children:P[e].glyph}),a]})},I={earned:`✓`,open:`○`,hidden:`🔒`},Ce=S(N)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,we=({state:e})=>(0,O.jsx)(Ce,{$earned:e===`earned`,"aria-hidden":`true`,children:I[e]}),Te=S.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,Ee=S.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,De=S(k)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,Oe=S.span`
  color: ${e=>e.theme.color.textMuted};
`,ke=S.span`
  color: ${e=>e.theme.color.good};
  font-weight: 600;
`,Ae=S.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,je=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&w(e,r.id)),Me=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),L=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},R=e=>e>5?10:14,Ne=S.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${R(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Pe=S.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Fe=S.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Ie=S.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Le=S(k)`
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
`,Re=S.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,z=S.span`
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
`,B=S.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,V=(e,t,n)=>{let r=m(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},ze=e=>{let t=[],n={};return e.forEach(e=>{let r=d[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Be=3,Ve=(e,t)=>t.filter(t=>!t.secret&&!w(e,t.id)&&h(e,t)).map(t=>({def:t,progress:m(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Be),H=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!w(t,e.id)),i=e.levels.filter(e=>w(t,e.id)).length;return(0,O.jsx)(Ne,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,O.jsx)(Fe,{$state:w(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},U=S.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,W=S.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,G=S.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,He=S.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,K=({def:e,onOpenManual:t})=>(0,O.jsx)(T,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),Ue=({def:e,state:t,groupName:n,manualOpen:i,onOpenManual:a})=>{let o=w(t,e.id),c=o?null:V(t,e,!1),l=s(e);return(0,O.jsxs)(U,{"aria-label":`${e.name} details`,children:[(0,O.jsxs)(W,{$earned:o,children:[o?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,O.jsx)(F,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:L(r(e),c,e.progressLabel)}),l&&(0,O.jsx)(F,{earned:o,full:!0,kind:`reward`,label:`${e.name} reward ${o?`earned`:`pending`}`,children:l}),e.details&&i&&(0,O.jsx)(K,{def:e,onOpenManual:a})]})},We=({entry:e,state:t,sharedBonus:n,sharedText:i,manualOpen:a,onOpenManual:o})=>{let c=e.levels.filter(e=>w(t,e.id)).length;return(0,O.jsxs)(U,{"aria-label":`${e.name} details`,children:[(0,O.jsxs)(W,{$earned:c===e.levels.length,children:[c,`/`,e.levels.length,` levels`]}),(0,O.jsx)(H,{entry:e,state:t}),e.levels.map((i,c)=>{let l=w(t,i.id),u=h(t,i),d=l?null:V(t,i,!1),f=!n&&s(i);return(0,O.jsxs)(G,{"aria-label":`${e.name} level ${c+1} ${u?l?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,O.jsxs)(He,{children:[(0,O.jsx)(we,{state:u?l?`earned`:`open`:`hidden`}),(0,O.jsxs)(`strong`,{children:[c+1,`. `,i.name]})]}),u&&(0,O.jsx)(F,{full:!0,kind:`requirement`,label:`${i.name} requirement`,children:L(r(i),d,i.progressLabel)}),u&&f&&(0,O.jsx)(F,{earned:l,full:!0,kind:`reward`,label:`${i.name} reward ${l?`earned`:`pending`}`,children:f}),u&&i.details&&a&&(0,O.jsx)(K,{def:i,onOpenManual:o})]},i.id)}),n&&(0,O.jsxs)(F,{earned:c>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,i]})]})},Ge=({onChange:e})=>{let t=l(),n=(0,D.useRef)(e);return n.current=e,(0,D.useLayoutEffect)(()=>{n.current(t)},[t]),null},q=({game:e,onOpenManual:o,onOpenLeak:l,darkWeb:m=!1,tabletSinglePage:g=!1})=>{let{state:y,actions:S}=e,[T,E]=(0,D.useState)({}),M=(0,D.useRef)({}),[N,P]=(0,D.useState)({}),[I,Ce]=(0,D.useState)(null),R=(0,D.useRef)(null);(0,D.useLayoutEffect)(()=>{if(!I)return;let e=d[I.id],t=R.current?.querySelector(`[data-achievement-target="${I.id}"]`)??(e&&R.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[I]);let Ne=e=>{let t=d[e.id];E(t=>({...t,[e.group]:!0})),P(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Ce({id:e.id})},[Fe,Be]=(0,D.useState)(!1),U=(e,t)=>e(e=>({...e,[t]:!e[t]})),W=(0,D.useRef)(!1),G=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!N[e]&&(S?.recordTitleDescriptionOpened?.(),m&&t&&l?.(e)),P(t=>!n||!W.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>d[e])),[e]:!0})},He=(e,t=!1)=>{N[e]||(S?.recordTitleDescriptionOpened?.(),m&&t&&l?.(e)),U(P,e)},K=te(),q=!!o&&i(y,t[`achievements section`]),Ke=new Set(_(y)),J=C.map(e=>({...e,members:n.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===m).filter(e=>!e.reveal||i(y,e.reveal)||e.members.some(e=>h(y,e))),Y=m?J.reduce((e,t)=>e+t.members.length,0):0,X=m?J.reduce((e,t)=>e+t.members.filter(e=>w(y,e.id)).length,0):0,Z=Ve(y,J.flatMap(e=>e.members)),Q=ee(y),qe=J.reduce((e,t)=>e+p(y,t.id).bonus,0),$=J.reduce((e,t)=>e+p(y,t.id).total,0),Je=(0,O.jsxs)(se,{ref:R,children:[m?(0,O.jsxs)(ce,{children:[(0,O.jsxs)(b,{title:`Dark web`,children:[(0,O.jsx)(ae,{type:`button`,onClick:()=>{S?.recordEasterEgg?.(`darkWebAddressTapped`),Be(!0)},children:re}),(0,O.jsx)(oe,{role:`status`,children:Fe?`404 · Address not found.`:``}),(0,O.jsxs)(le,{"aria-label":`secrets ${X} of ${Y}`,children:[X,`/`,Y,` leaks`]})]}),(0,O.jsx)(z,{$percent:Y>0?Math.round(X/Y*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,O.jsxs)(ce,{children:[(0,O.jsx)(b,{title:`Achievements`,children:(0,O.jsxs)(le,{children:[(0,O.jsxs)(`span`,{"aria-label":`total stars ${Q} of ${$}${qe>0?`, including ${qe} bonus`:``}`,children:[Q,`/`,$,` stars`]}),` · `,(0,O.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((ne(y)-1)*100),`%`]})]})}),(0,O.jsx)(z,{$percent:$>0?Math.round(Q/$*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Z.length>0&&(0,O.jsxs)(de,{"aria-label":`up next`,children:[(0,O.jsx)(me,{children:`Up next`}),Z.map(({def:e,current:t,target:n})=>(0,O.jsxs)(Le,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Ne(e),type:`button`,children:[(0,O.jsxs)(Re,{children:[(0,O.jsx)(`strong`,{children:e.name}),(0,O.jsxs)(B,{$color:K.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,O.jsx)(ye,{"aria-hidden":`true`,children:`›`})]})]}),(0,O.jsx)(z,{$percent:Math.round(t/n*100)}),(0,O.jsx)(F,{kind:`requirement`,label:`${e.name} up next details`,children:a(e)})]},e.id))]}),(0,O.jsx)(ue,{"aria-label":`achievements page`,children:J.map(e=>{let t=e.members.filter(e=>w(y,e.id)).length,n=Ke.has(e.id),i=p(y,e.id),l=ze(e.members),u=l.length===1&&l[0].levels?l[0]:null;M.current[e.id]??=t>0&&!n;let d=m||(T[e.id]??M.current[e.id]),g=n&&!d?null:[...e.members].reverse().find(e=>w(y,e.id)),_=`${t}/${e.members.length}${n&&i.bonus>0?` · +${i.bonus} star${i.bonus===1?``:`s`}`:``}`;return(0,O.jsxs)(fe,{"aria-label":`${e.name} achievement group`,children:[!m&&(0,O.jsx)(pe,{children:(0,O.jsxs)(_e,{"aria-expanded":d,"aria-label":`${e.name}${g?` · ${g.name}`:``} · ${_} group`,onClick:()=>E(t=>({...t,[e.id]:!d})),type:`button`,children:[(0,O.jsx)(ve,{children:e.name}),(0,O.jsxs)(he,{children:[g&&(0,O.jsx)(ge,{"aria-label":`${e.name} latest ${g.name}`,children:g.name}),g&&(0,O.jsx)(`span`,{children:`\xA0·\xA0`}),(0,O.jsx)(B,{$color:n?K.color.good:K.color.textMuted,"aria-label":`${e.name} ${t} of ${e.members.length} earned${n?`, group complete`:``}`,style:{fontSize:`inherit`},children:_}),(0,O.jsx)(ye,{$open:d,"aria-hidden":`true`,children:`›`})]})]})}),!d&&t>0&&(0,O.jsx)(z,{$percent:Math.round(t/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),d&&l.map(t=>{if(t.levels){let n=t.levels.filter(e=>w(y,e.id)).length,i=t.levels.length,l=n===i,d=t.levels.find(e=>!w(y,e.id)),p=h(y,d),m=[...t.levels].reverse().find(e=>w(y,e.id))??t.levels[0],g=u?d?`Next: ${d.name}`:`All ${i} levels`:m.name,_=!u&&d&&d!==m?`Next: ${d.name}`:!u&&d?`Next`:``,v=d&&p?L(a(d),V(y,d,!1)):``,b=d&&(v||_!==`Next`)?[_,v].filter(Boolean).join(_===`Next`?`: `:` · `):null,x=f(t.levels[0])&&t.levels.every(e=>f(e)===f(t.levels[0]))?t.levels[0]:null,S=x&&(t.levels.every(e=>s(e)===s(x))?s(x):f(x)),C=l?x?[`Each level: ${f(x)}`]:Me(t.levels.filter((e,n)=>!je(y,t.levels,n)).map(f).filter(Boolean)):[];return(0,O.jsx)(c,{id:t.key,onOpenChange:G(t.key),open:!!N[t.key],title:u?e.name:t.name,children:e=>{let c=!e.wide&&e.open;return(0,O.jsxs)(be,{$selected:e.wide&&e.open,"aria-label":`${t.name} achievement level ${n} of ${i}`,children:[(0,O.jsx)(A,{$earned:l,"aria-hidden":`true`,children:l?`✓`:u?n:`○`}),(0,O.jsxs)(xe,{$earned:n>0,style:{flex:1,minWidth:0},children:[(0,O.jsxs)(Ie,{children:[(0,O.jsx)(`span`,{style:{minWidth:0},children:(0,O.jsx)(k,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${g}, ${t.name} details`,"data-achievement-series":t.key,onClick:e.toggle,type:`button`,children:(0,O.jsx)(`strong`,{children:g})})}),(0,O.jsxs)(Pe,{children:[!c&&(0,O.jsx)(H,{compact:!0,entry:t,state:y}),!u&&!l&&(0,O.jsxs)(B,{$color:K.color.textMuted,children:[n,`/`,i]})]})]}),c&&(0,O.jsx)(H,{entry:t,state:y}),!c&&b&&(0,O.jsx)(F,{kind:`requirement`,label:`${t.name} next requirement`,children:b}),!c&&C.length>0&&(0,O.jsx)(F,{earned:!0,kind:`reward`,label:`${t.name} reward`,children:C.join(`, `)}),c&&t.levels.map((e,n)=>{let i=w(y,e.id),c=h(y,e),l=!!N[e.id],u=c?i?`earned`:`open`:`hidden`,d=i?null:V(y,e,!1),p=!x&&(l||!je(y,t.levels,n));return(0,O.jsxs)(Te,{"aria-label":`${t.name} level ${n+1} ${c?i?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,O.jsx)(Ee,{children:(0,O.jsxs)(j,{$oneLine:!0,style:{color:K.color.text,minWidth:0},children:[(0,O.jsx)(we,{state:u}),c?(0,O.jsxs)(k,{"data-achievement-target":e.id,"aria-expanded":l,"aria-label":`${e.name} details`,onClick:()=>He(e.id),type:`button`,children:[n+1,`. `,e.name]}):`${n+1}. ${e.name}`,c&&e.details&&q&&(0,O.jsx)(De,{"aria-label":`${e.name} in the Manual`,onClick:()=>o(e.id),type:`button`,children:`ⓘ`}),c&&!l&&(!i||!f(e))&&(0,O.jsxs)(Oe,{children:[(0,O.jsx)(Se,{"aria-label":`requirement`,role:`img`,children:`◎`}),L(a(e),d,e.progressLabel)]}),c&&!l&&i&&p&&f(e)&&(0,O.jsxs)(ke,{role:`group`,"aria-label":`${e.name} reward earned`,children:[(0,O.jsx)(Se,{"aria-hidden":`true`,children:`🎁`}),f(e)]})]})}),c&&l&&(0,O.jsxs)(Ae,{children:[(0,O.jsx)(F,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:L(r(e),d,e.progressLabel)}),s(e)&&(0,O.jsx)(F,{earned:i,full:!0,kind:`reward`,label:`${e.name} reward ${i?`earned`:`pending`}`,children:s(e)})]})]},e.id)}),c&&x&&(0,O.jsxs)(F,{earned:n>0,full:!0,kind:`reward`,label:`${t.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,S]})]}),e.wide&&e.render((0,O.jsx)(We,{entry:t,manualOpen:q,onOpenManual:o,sharedBonus:x,sharedText:S,state:y}))]})}},t.key)}let{def:n}=t,i=w(y,n.id),l=n.secret&&!i,d=!l&&!h(y,n),p=(t=null)=>{let c=!t?.wide&&!!t?.open,u=l||d||i?null:V(y,n,!1),p=l?`???`:n.name,h=l||d?null:c?s(n):f(n),g=l||d||i&&!c&&h?``:L(c?r(n):a(n),u,n.progressLabel),_=h&&(i||c);return(0,O.jsxs)(be,{$selected:!!(t?.wide&&t.open),"aria-label":`${p} achievement ${i?`earned`:`not yet earned`}`,children:[i?(0,O.jsx)(A,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):d?(0,O.jsx)(A,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,O.jsx)(A,{"aria-hidden":`true`,children:l?`?`:`○`}),(0,O.jsxs)(xe,{$earned:i,style:{flex:1,minWidth:0},children:[l||d?(0,O.jsx)(`strong`,{children:p}):(0,O.jsxs)(`span`,{children:[(0,O.jsx)(k,{"data-achievement-target":n.id,"aria-controls":t.controls,"aria-expanded":t.open,"aria-label":`${n.name} details`,onClick:t.toggle,type:`button`,children:(0,O.jsx)(`strong`,{children:p})}),n.details&&q&&(0,O.jsx)(De,{"aria-label":`${n.name} in the Manual`,onClick:()=>o(n.id),type:`button`,children:`ⓘ`})]}),g&&(0,O.jsx)(F,{full:c,kind:`requirement`,label:`${n.name} requirement`,children:g}),_&&(0,O.jsx)(F,{earned:i,full:c||m,kind:`reward`,label:`${n.name} reward ${i?`earned`:`pending`}`,children:h})]}),t?.wide&&t.render((0,O.jsx)(Ue,{def:n,groupName:e.name,manualOpen:q,onOpenManual:o,state:y}))]})};return l||d?(0,O.jsx)(D.Fragment,{children:p()},n.id):(0,O.jsx)(c,{id:n.id,onOpenChange:G(n.id,i),open:!!N[n.id],title:n.name,children:p},n.id)})]},e.id)})})]});if(m)return(0,O.jsx)(x,{theme:v,children:(0,O.jsx)(ie,{"data-dark-web-frame":!0,children:Je})});let Ye=Z[0]&&(d[Z[0].def.id]?.id??Z[0].def.id),Xe=Z[0]?.def.group;return(0,O.jsxs)(u,{defaultId:Ye??null,enabled:g,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,O.jsx)(Ge,{onChange:e=>{W.current=e,e&&Ye&&T[Xe]!==!1&&(Object.entries(N).some(([e,t])=>t&&!d[e])||(E(e=>Xe in e?e:{...e,[Xe]:!0}),P(e=>({...e,[Ye]:!0}))))}}),Je]})};export{re as DARK_WEB_ADDRESS,q as default};