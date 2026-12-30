import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{A as t,Ai as n,Ca as r,Hn as i,Mr as a,Ni as o,Ti as s,U as c,Vi as l,W as u,an as d,cn as f,ha as p,ln as m,oa as h,oi as g,on as _,sn as v,ui as y,un as b,xa as x,ya as S}from"./index-BPXZ8ezJ.js";var C=e(r(),1),w=n(),T=S.p`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  flex-wrap: wrap;
  font-size: ${e=>e.theme.type.scale.xs.size};
  gap: ${e=>e.theme.space.md};
  justify-content: center;
  margin: ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.sm};
`,E=S.details`
  margin-block: 0 .48rem;
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  background: ${e=>e.theme.color.surfaceRaised};
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.sm.size};

  summary {
    display: flex;
    align-items: center;
    gap: .48rem;
    min-height: 44px;
    padding-inline: .62rem;
    cursor: pointer;
    list-style: none;
    font-weight: 700;
    border-radius: inherit;
    &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: 2px; }
    &::-webkit-details-marker { display: none; }
  }
  .guide-symbol { color: ${e=>e.theme.color.accent}; flex: none; }
  .guide-arrow { margin-inline-start: auto; color: ${e=>e.theme.color.textMuted}; }
  &[open] .guide-arrow { transform: rotate(180deg); }
  dl {
    margin: 0 .62rem;
    padding-block: .48rem .62rem;
    border-top: 1px solid ${e=>e.theme.color.border};
    display: grid;
    gap: .42rem;
  }
  dt { font-weight: 700; }
  dd { margin: .1rem 0 0; color: ${e=>e.theme.color.textMuted}; line-height: 1.4; }
`,D=()=>(0,w.jsxs)(E,{children:[(0,w.jsxs)(`summary`,{children:[(0,w.jsx)(`span`,{className:`guide-symbol`,"aria-hidden":`true`,children:`ⓘ`}),`How challenges work`,(0,w.jsx)(`span`,{className:`guide-arrow`,"aria-hidden":`true`,children:`⌄`})]}),(0,w.jsxs)(`dl`,{children:[(0,w.jsxs)(`div`,{children:[(0,w.jsx)(`dt`,{children:`Different rules`}),(0,w.jsx)(`dd`,{children:`Play a separate Factory run with a twist, such as half-speed Kilobytes.`})]}),(0,w.jsxs)(`div`,{children:[(0,w.jsx)(`dt`,{children:`Keep your run`}),(0,w.jsx)(`dd`,{children:`Your main Factory pauses and picks up where you left off when you finish or exit.`})]}),(0,w.jsxs)(`div`,{children:[(0,w.jsx)(`dt`,{children:`Unlock faster automation`}),(0,w.jsx)(`dd`,{children:`Reach the target, then Purge. Your first clear unlocks speed upgrades for the automation shown under Reward.`})]})]})]}),O=S.div`
  display: grid;
  gap: 6px;
  /* Five at ordinary sizes; fewer only when larger type needs a wider tile. */
  grid-template-columns: repeat(auto-fit,
    minmax(min(100%, max(44px, 2.35rem, calc((100% - 24px) / 5))), 1fr));
`,k={completed:x`
    background: color-mix(in srgb, ${e=>e.theme.color.good} 14%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.good};
  `,available:x`
    border-color: ${e=>e.theme.color.warn};
  `,active:x`
    background: color-mix(in srgb, ${e=>e.theme.color.warn} 18%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.warn};
    border-width: 2px;
  `,locked:x``},A=(e,t)=>t===`completed`?e.color.good:t===`locked`?e.color.textFaint:e.color.warn,j=S.button`
  align-items: center;
  aspect-ratio: 1.25;
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  color: ${e=>e.theme.color.text};
  cursor: pointer;
  display: flex;
  flex-direction: column;
  font: inherit;
  gap: 1px;
  inline-size: 100%;
  justify-content: center;
  min-block-size: 2.75rem;
  min-width: 0;
  padding: 2px;
  ${e=>k[e.$status]}
  ${e=>e.$selected&&x`
    outline: 2px solid ${e.theme.color.text};
    outline-offset: 1px;
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,M=S.span`
  color: ${e=>e.$status===`locked`?e.theme.color.textFaint:e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
  line-height: 1.1;
`,N=S.span`
  color: ${e=>A(e.theme,e.$status)};
  font-size: 0.68rem;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,P=S.section`
  background: color-mix(in srgb, ${e=>e.theme.color.accent} 7%, ${e=>e.theme.color.surface});
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  display: grid;
  gap: 0.55rem;
  margin-top: ${e=>e.theme.space.lg};
  padding: clamp(0.65rem, 3vw, 1rem);
  min-width: 0;
  overflow-wrap: anywhere;
  & > :is(button, div:last-child button) { min-height: 44px; }
`,F=S.div`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 0.6rem;
  align-items: center;
  h2 { font-size: 1.18em; line-height: 1.18; margin: 0; }
`,I=S.span`
  display: grid;
  place-items: center;
  inline-size: 2.4em;
  block-size: 2.4em;
  border-radius: ${e=>e.theme.radius.md};
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.accent};
`,L=S.span`
  display: block;
  color: ${e=>e.$status===`locked`?e.theme.color.textMuted:A(e.theme,e.$status)};
  font-size: 0.74em;
  font-weight: 650;
`,R=S.p`
  margin: 0;
  color: ${e=>e.theme.color.text};
  font-size: 0.9em;
  line-height: 1.4;
`,z=S.div`
  display: grid;
  row-gap: 0.28rem;
  border-top: 1px solid ${e=>e.theme.color.border};
  padding-top: 0.45rem;
`,B=S.div`
  color: ${e=>e.theme.color.textMuted};
  display: grid;
  grid-template-columns: 1.25em minmax(0, 1fr);
  align-items: start;
  gap: 0.35rem;
  font-size: 0.85em;
`,V=Object.fromEntries(p.map(e=>[e.name,e.symbol])),H={speedUp:`🌐`,scaleUp:`⏩`,restage:`🧬`,overclock:`🚀`,purge:`✦`},U=e=>{if(e.automation?.kind===`global`)return H[e.automation.key]??e.target;let t=e.target.startsWith(`⚙ `),n=t?e.target.slice(2):e.target;return`${t?`⚙`:``}${V[n]??n}`},W={active:`active`,completed:`completed`,available:`ready`,locked:`locked`},G=(e,t)=>g(e)?.id===t.id?`active`:y(e,t.id)?`completed`:`available`,K=({def:e,state:t,onCancel:n,onConfirm:r})=>{if(!e)return null;let i=y(t,e.id),a=o.enabled&&i&&Number.isFinite(t.challenges.bestSeconds?.[e.id])&&!t.achievements?.earned?.brokenPencil;return(0,w.jsxs)(c,{confirmLabel:i?`Start repeat`:`Start challenge`,onCancel:n,onConfirm:r,open:!0,title:`Start ${f(e)}?`,children:[(0,w.jsx)(`p`,{children:e.rule}),(0,w.jsxs)(`p`,{children:[`Goal: `,d(e.goal),`, then Purge.`]}),(0,w.jsxs)(`p`,{children:[`Your current Purge pauses while you play and resumes when the challenge ends.`,i?` Repeats award no PP.`:``]}),a&&(0,w.jsx)(`p`,{children:`Win the repeat to earn Broken Pencil.`})]})},q=({state:e,onStart:n,onExit:r})=>{let o=g(e),c=l.filter(e=>h.has(e.id)).map(t=>{let n=a(e,t.id);return{def:t,unlocked:n,status:n?G(e,t):`locked`}}),[p,y]=(0,C.useState)(null),x=c.find(e=>e.status===`active`)??c.find(e=>e.status===`available`),S=c.find(e=>e.def.id===p)??x,E=c.reduce((e,t)=>({...e,[t.status]:(e[t.status]??0)+1}),{}),k=({def:t,unlocked:n,status:r})=>{if(!n)return`🔒 P${i(t)}`;if(r===`active`)return`active`;let a=e.challenges?.bestSeconds?.[t.id];return r===`completed`?a===void 0?`✓`:`✓${_(a).replace(` `,``)}`:U(t)};return(0,w.jsx)(`div`,{"aria-label":`challenges firmware page`,children:(0,w.jsxs)(u,{children:[(0,w.jsx)(D,{}),(0,w.jsxs)(T,{"aria-label":`challenge counts`,children:[(0,w.jsxs)(N,{$status:`completed`,children:[`● done `,E.completed??0]}),(0,w.jsxs)(N,{$status:`available`,children:[`● ready `,(E.available??0)+(E.active??0)]}),(0,w.jsxs)(N,{$status:`locked`,children:[`● locked `,E.locked??0]})]}),(0,w.jsx)(O,{role:`group`,"aria-label":`factory challenge tiles`,children:c.map(e=>{let{def:t,unlocked:n,status:r}=e;return(0,w.jsxs)(j,{$selected:S?.def.id===t.id,$status:r,"aria-label":`${t.id} ${t.codename}, ${W[r]}`,"aria-pressed":S?.def.id===t.id,onClick:()=>y(t.id),title:n?f(t):`${f(t)} · ${m(t)}`,type:`button`,children:[(0,w.jsx)(M,{$status:r,children:t.id}),(0,w.jsx)(N,{$status:r,children:k(e)})]},t.id)})}),S&&(0,w.jsxs)(P,{"aria-label":`challenge ${S.def.id}`,children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(I,{"aria-hidden":`true`,children:S.unlocked?`🏁`:`🔒`}),(0,w.jsxs)(`div`,{children:[(0,w.jsx)(L,{$status:S.status,children:S.unlocked?{active:`In progress`,available:`Ready to play`,completed:`Cleared`}[S.status]:m(S.def)}),(0,w.jsx)(`h2`,{children:f(S.def)}),S.unlocked&&b(e,S.def.id)&&(0,w.jsx)(L,{children:`Guided challenge`})]})]}),S.unlocked&&(0,w.jsx)(R,{children:S.def.rule}),(0,w.jsxs)(z,{children:[(0,w.jsxs)(B,{role:`group`,"aria-label":`Reward`,children:[(0,w.jsx)(`span`,{"aria-hidden":`true`,children:`🎁`}),(0,w.jsxs)(`span`,{children:[v(S.def),` speed upgrades`]})]}),S.unlocked&&(0,w.jsxs)(B,{role:`group`,"aria-label":`Goal`,children:[(0,w.jsx)(`span`,{"aria-hidden":`true`,children:`◎`}),(0,w.jsxs)(`span`,{children:[d(S.def.goal),`, then Purge`]})]})]}),S.unlocked&&S.status===`active`&&r&&(0,w.jsx)(t,{challenge:S.def,hasPausedPurge:!!e.challenges?.pausedFactory,onExit:r}),S.unlocked&&S.status!==`active`&&(0,w.jsx)(s,{"aria-label":`${S.status===`completed`?`Repeat`:`Start`} challenge ${f(S.def)}${o?` (disabled: another challenge is active)`:``}`,disabled:!!o,onClick:()=>n(S.def.id),title:o?`Finish or exit ${o.id} first`:`Start this challenge`,type:`button`,variant:`prestige`,children:S.status===`completed`?`↻ Repeat`:`🏁 Start`})]})]})})};export{q as n,K as t};