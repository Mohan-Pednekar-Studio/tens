import{Ei as e,G as t,Hr as n,K as r,Qr as i,Rr as a,Si as o,Ti as s,Ur as c,Vi as l,Vr as u,W as d,Wr as f,Yr as p,Z as m,_a as h,da as g,ha as _,si as v,va as y,xi as b}from"./index-BgsNqtLP.js";var x=e(),S=_.main`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.85rem;
  max-width: 520px;
  margin: 0 auto;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 1rem calc(1.25rem + env(safe-area-inset-bottom));
  color: ${e=>e.theme.color.text};
  font-variant-numeric: tabular-nums;
`,C=_.p`
  color: ${e=>e.theme.color.accent};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.35rem;
  font-weight: 600;
  margin: 0;
`,w=_.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  line-height: 1.4;
  margin: 0;
  text-align: center;
`,T=_.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.xs};
  width: 100%;
`,E=_(d)`
  align-items: center;
  border-left: 3px solid ${e=>e.$accent};
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-areas:
    'name boost buy'
    'details details details';
  grid-template-columns: minmax(0, 1fr) auto 9rem;
  padding: 3px ${e=>e.theme.space.xs} 3px ${e=>e.theme.space.md};
  row-gap: 0;
  ${e=>e.$selected&&h`
    box-shadow: ${e.theme.shadow.sm}, inset 0 0 0 2px ${e.theme.color.accent};
  `}

  @container game-pane (max-width: 40rem) {
    column-gap: 6px;
    grid-template-columns: minmax(0, 1fr) auto 7.9rem;
    padding: 3px 3px 3px ${e=>e.theme.space.sm};
  }

  @container game-pane (max-width: 24.5rem) {
    grid-template-columns: minmax(0, 1fr) auto 7.3rem;
  }
`,D=h`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,O=_.div`
  align-items: center;
  column-gap: ${e=>e.theme.space.xs};
  display: flex;
  grid-area: name;
  min-width: 0;
`,k=_.button`
  background: none;
  border: 0;
  color: inherit;
  cursor: pointer;
  flex-shrink: 0;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
  line-height: ${e=>e.theme.type.scale.md.lineHeight};
  min-height: 44px;
  min-width: 44px;
  padding: 0;
  text-align: left;

  &:focus-visible {
    border-radius: ${e=>e.theme.radius.sm};
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,A=_.span`
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 500;
  ${D}
`,j=_.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  grid-area: boost;
  text-align: right;
  ${D}
`,M=_(b)`
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  grid-area: buy;
  min-height: 44px;
  padding: 0.2em 0.6em;
  width: 100%;
  white-space: normal;
  overflow-wrap: anywhere;

  @container game-pane (max-width: 40rem) {
    font-size: ${e=>e.theme.type.scale.xs.size};
    padding: 0 0.5em;
  }
`,N=_.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  grid-area: details;
  margin-top: ${e=>e.theme.space.xs};
  padding: ${e=>e.theme.space.xs} 0 2px;
`,P=_.dl`
  display: grid;
  font-size: ${e=>e.theme.type.scale.sm.size};
  gap: 0.45rem 1rem;
  grid-template-columns: max-content minmax(0, 1fr);
  margin: 0;
  padding: 0.85rem;

  dt {
    color: ${e=>e.theme.color.textMuted};
  }

  dd {
    margin: 0;
    min-width: 0;
    overflow-wrap: anywhere;
  }
`,F=Object.fromEntries(g.map(e=>[e.id,e])),I=({game:e,tabletSinglePage:d=!1})=>{let{actions:h,state:g}=e,_=g.purge?.points??0,b=f(g),D=i(g),I=y(),L=(e,t)=>{e.open||h?.recordTitleDescriptionOpened?.(),e.toggle(t)},R=l.reduce((e,t,n)=>(g.computeFlops?.owned?.[t.id]??0)>0||a(g,t.id)?n:e,-1),z=l.slice(0,Math.max(1,R+2));return(0,x.jsx)(r,{enabled:d,label:`Tier details`,placeholder:`Pick a tier to see its details.`,children:(0,x.jsxs)(S,{"aria-label":`compute flops screen`,children:[(0,x.jsx)(m,{title:`Compute`,children:(0,x.jsx)(C,{"aria-label":`cumulative flops boost`,children:u(b)})}),!D&&(0,x.jsxs)(w,{children:[`Unlocks at `,100,` PP — you have `,v(_),` PP.`]}),(0,x.jsx)(T,{"aria-label":`compute flops tiers`,children:z.map((e,r)=>{let i=g.computeFlops?.owned?.[e.id]??0,l=c(g,e.boostsTierId),u=n(e,i),d=a(g,e.id),f=F[e.boostsTierId],m=f?.name??e.boostsTierId,y=Number((p(g)*100).toFixed(4)).toString();return(0,x.jsx)(t,{id:e.id,title:`${e.name} · ${e.outputLabel}`,children:t=>(0,x.jsxs)(E,{$accent:I.tierAccents[r%I.tierAccents.length],$selected:t.wide&&t.open,"aria-label":`${e.name} · ${e.outputLabel} compute tier`,children:[(0,x.jsxs)(O,{children:[(0,x.jsx)(k,{"aria-controls":t.controls,"aria-expanded":t.open,"aria-label":`${e.symbol}: ${e.name} (${e.outputLabel}) details`,onClick:e=>L(t,e),type:`button`,title:`${e.name} · ${e.outputLabel}`,children:e.symbol}),(0,x.jsxs)(A,{title:`Owned`,children:[(0,x.jsx)(s,{children:`Owned: `}),v(i)]})]}),(0,x.jsxs)(j,{title:`${m} production multiplier`,children:[f?.symbol??m,` ×`,l.toFixed(2)]}),(0,x.jsx)(M,{"aria-label":`buy ${e.name} (${e.outputLabel}) for ${v(u)} Purge Points`,disabled:!D||!d,onClick:()=>h.buyComputeFlopsTier(e.id),title:D?d?`Spend ${v(u)} PP for +${y}%/s on ${m}`:`Costs ${v(u)} PP — you have ${v(_)} PP`:`Reach 100 PP to reveal Compute`,type:`button`,variant:`success`,children:(0,x.jsxs)(o,{children:[v(u),` PP`]})}),t.render(t.wide?(0,x.jsxs)(P,{"aria-label":`${e.name} details`,children:[(0,x.jsx)(`dt`,{children:`Output`}),(0,x.jsx)(`dd`,{children:e.outputLabel}),(0,x.jsx)(`dt`,{children:`Owned`}),(0,x.jsx)(`dd`,{children:v(i)}),(0,x.jsx)(`dt`,{children:`Boosts`}),(0,x.jsxs)(`dd`,{children:[m,` production`]}),(0,x.jsx)(`dt`,{children:`Each adds`}),(0,x.jsxs)(`dd`,{children:[`+`,y,`%/s`]}),(0,x.jsxs)(`dt`,{children:[m,` now`]}),(0,x.jsxs)(`dd`,{children:[`×`,l.toFixed(4)]}),(0,x.jsx)(`dt`,{children:`Next costs`}),(0,x.jsxs)(`dd`,{children:[v(u),` PP`]})]}):(0,x.jsxs)(N,{children:[e.name,` · `,e.outputLabel,` · +`,y,`%/s `,m,` production each ·`,` `,m,` ×`,l.toFixed(4)]}))]})},e.id)})})]})})};export{I as default};