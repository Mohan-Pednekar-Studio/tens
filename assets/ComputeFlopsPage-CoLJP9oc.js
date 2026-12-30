import{$r as e,Ai as t,Ei as n,G as r,Gi as i,Gr as a,Hr as o,Jr as s,K as c,Kr as l,Sa as u,Ti as d,W as f,Z as p,di as m,ha as h,ki as g,ni as _,qr as v,xa as y,ya as b}from"./index-BBPRK5zB.js";var x=t(),S=b.main`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.85rem;
  max-width: 520px;
  margin: 0 auto;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 1rem calc(1.25rem + env(safe-area-inset-bottom));
  color: ${e=>e.theme.color.text};
  font-variant-numeric: tabular-nums;
`,C=b.p`
  color: ${e=>e.theme.color.accent};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.35rem;
  font-weight: 600;
  margin: 0;
`,w=b.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  line-height: 1.4;
  margin: 0;
  text-align: center;
`,T=b.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.xs};
  width: 100%;
`,E=b(f)`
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
  ${e=>e.$selected&&y`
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
`,D=y`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,O=b.div`
  align-items: center;
  column-gap: ${e=>e.theme.space.xs};
  display: flex;
  grid-area: name;
  min-width: 0;
`,k=b.button`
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
`,A=b.span`
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 500;
  ${D}
`,j=b.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  grid-area: boost;
  text-align: right;
  ${D}
`,M=b(d)`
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
`,N=b.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  grid-area: details;
  margin-top: ${e=>e.theme.space.xs};
  padding: ${e=>e.theme.space.xs} 0 2px;
`,P=b.dl`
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
`,F=Object.fromEntries(h.map(e=>[e.id,e])),I=({game:t,tabletSinglePage:d=!1})=>{let{actions:f,state:h}=t,y=h.purge?.points??0,b=s(h),D=_(h),I=u(),L=(e,t)=>{e.open||f?.recordTitleDescriptionOpened?.(),e.toggle(t)},R=i.reduce((e,t,n)=>(h.computeFlops?.owned?.[t.id]??0)>0||o(h,t.id)?n:e,-1),z=i.slice(0,Math.max(1,R+2));return(0,x.jsx)(c,{enabled:d,label:`Tier details`,placeholder:`Pick a tier to see its details.`,children:(0,x.jsxs)(S,{"aria-label":`compute flops screen`,children:[(0,x.jsx)(p,{title:`Compute`,children:(0,x.jsx)(C,{"aria-label":`cumulative flops boost`,children:a(b)})}),!D&&(0,x.jsxs)(w,{children:[`Unlocks at `,100,` PP — you have `,m(y),` PP.`]}),(0,x.jsx)(T,{"aria-label":`compute flops tiers`,children:z.map((t,i)=>{let a=h.computeFlops?.owned?.[t.id]??0,s=v(h,t.boostsTierId),c=l(t,a),u=o(h,t.id),d=F[t.boostsTierId],p=d?.name??t.boostsTierId,_=Number((e(h)*100).toFixed(4)).toString();return(0,x.jsx)(r,{id:t.id,title:`${t.name} · ${t.outputLabel}`,children:e=>(0,x.jsxs)(E,{$accent:I.tierAccents[i%I.tierAccents.length],$selected:e.wide&&e.open,"aria-label":`${t.name} · ${t.outputLabel} compute tier`,children:[(0,x.jsxs)(O,{children:[(0,x.jsx)(k,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${t.symbol}: ${t.name} (${t.outputLabel}) details`,onClick:t=>L(e,t),type:`button`,title:`${t.name} · ${t.outputLabel}`,children:t.symbol}),(0,x.jsxs)(A,{title:`Owned`,children:[(0,x.jsx)(g,{children:`Owned: `}),m(a)]})]}),(0,x.jsxs)(j,{title:`${p} production multiplier`,children:[d?.symbol??p,` ×`,s.toFixed(2)]}),(0,x.jsx)(M,{"aria-label":`buy ${t.name} (${t.outputLabel}) for ${m(c)} Purge Points`,disabled:!D||!u,onClick:()=>f.buyComputeFlopsTier(t.id),title:D?u?`Spend ${m(c)} PP for +${_}%/s on ${p}`:`Costs ${m(c)} PP — you have ${m(y)} PP`:`Reach 100 PP to reveal Compute`,type:`button`,variant:`success`,children:(0,x.jsxs)(n,{children:[m(c),` PP`]})}),e.render(e.wide?(0,x.jsxs)(P,{"aria-label":`${t.name} details`,children:[(0,x.jsx)(`dt`,{children:`Output`}),(0,x.jsx)(`dd`,{children:t.outputLabel}),(0,x.jsx)(`dt`,{children:`Owned`}),(0,x.jsx)(`dd`,{children:m(a)}),(0,x.jsx)(`dt`,{children:`Boosts`}),(0,x.jsxs)(`dd`,{children:[p,` production`]}),(0,x.jsx)(`dt`,{children:`Each adds`}),(0,x.jsxs)(`dd`,{children:[`+`,_,`%/s`]}),(0,x.jsxs)(`dt`,{children:[p,` now`]}),(0,x.jsxs)(`dd`,{children:[`×`,s.toFixed(4)]}),(0,x.jsx)(`dt`,{children:`Next costs`}),(0,x.jsxs)(`dd`,{children:[m(c),` PP`]})]}):(0,x.jsxs)(N,{children:[t.name,` · `,t.outputLabel,` · +`,_,`%/s `,p,` production each ·`,` `,p,` ×`,s.toFixed(4)]}))]})},t.id)})})]})})};export{I as default};