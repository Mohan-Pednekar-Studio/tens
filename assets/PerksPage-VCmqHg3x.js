import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$ as t,$i as n,$r as r,An as i,Br as a,Ci as o,Dr as s,Ei as c,Er as l,Fi as u,Fn as d,Gr as f,Hi as p,I as m,Ii as h,In as g,Jr as _,K as v,Kr as y,L as b,Li as x,Ln as S,Lr as C,Mn as ee,Mr as te,Nn as ne,Or as re,Pn as ie,Q as ae,Qn as oe,R as se,Ri as w,Rn as ce,Ti as T,Vi as le,Vn as ue,W as E,Xi as de,Xr as fe,Yn as pe,Z as me,Zr as he,_a as ge,_n as _e,_r as ve,ar as ye,at as be,bi as xe,br as Se,cn as Ce,cr as we,da as Te,di as Ee,dr as De,en as D,er as Oe,et as ke,fi as Ae,fr as je,gn as Me,ha as O,hn as Ne,ii as Pe,ir as Fe,it as Ie,jn as Le,jr as Re,k,kr as ze,la as Be,ln as Ve,mn as He,mr as Ue,ni as We,nt as Ge,oi as Ke,or as A,pr as qe,q as j,qn as Je,qr as M,rr as Ye,rt as Xe,si as N,sr as Ze,ui as Qe,ur as $e,va as P,vi as et,vr as tt,wi as nt,xi as F,xn as rt,ya as it,yi as at,yr as ot,z as st,zn as ct,zr as lt}from"./index-Cc-xPp0D.js";import{t as I}from"./Switch-B33ytglo.js";import{t as ut}from"./FactoryTab-DJpADY-W.js";var L=c(),dt=({game:e})=>{if(!s(e.state))return null;let t=!!e.buyMaxMode;return(0,L.jsx)(I,{$on:t,"aria-label":`Buy max mode`,"aria-pressed":t,onClick:()=>e.setBuyMaxMode(!t),title:t?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},R=O.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,ft=O(F)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&ge`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,pt=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],mt=({game:e})=>(0,L.jsx)(R,{role:`group`,"aria-label":`buy mode`,children:pt.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,L.jsx)(ft,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),ht=O.div`
  display: grid;
  gap: clamp(0.2rem, 1.2vw, 0.4rem);
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,gt=O(F)`
  min-width: 0;
  min-height: 2.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0.3rem 0.15rem;
  font-size: clamp(0.8rem, 3.5vw, 0.9rem);
  line-height: 1.2;
  white-space: normal;
  overflow-wrap: anywhere;
  width: 100%;

  ${e=>e.$selected&&ge`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,_t=({value:e,onChange:t})=>(0,L.jsx)(ht,{role:`group`,"aria-label":`default boost preference`,children:Object.keys(w).map(n=>{let r=D[n],i=e===n;return(0,L.jsxs)(gt,{"aria-label":`set default boost to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Default boost: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:[(0,L.jsx)(`span`,{"aria-hidden":`true`,children:r.icon}),(0,L.jsx)(`span`,{children:r.label})]},`auto-${n}`)})}),vt=e(it(),1),yt=O.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,bt=O.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,xt=O.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,z=O(E)`
  gap: 0.4rem;
`,B=O.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,St=O.div`
  align-items: center;
  column-gap: 0.6rem;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  min-height: 2.75rem;
  padding: 0.35rem 0;
  /* The upgrade shown in the side panel on a wide iPad. */
  ${e=>e.$selected&&`box-shadow: inset 3px 0 0 ${e.theme.color.accent}; margin-left: -0.6rem; padding-left: 0.6rem;`}

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }

  & > :last-child {
    justify-self: end;
  }
`,Ct=O.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(min(100%, ${e=>e.$narrow?`4.75rem`:`18.5rem`}), 1fr));
`,wt=({tier:e})=>(0,L.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,L.jsx)(T,{children:e.name}),(0,L.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),Tt=O.div`
  background: ${e=>e.$bare?`transparent`:e.theme.color.surfaceSunken};
  border: ${e=>e.$bare?`none`:`1px solid ${e.theme.color.border}`};
  border-radius: ${e=>e.theme.radius.sm};
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  min-width: 0;
  grid-column: ${e=>e.$fullWidth?`1 / -1`:`auto`};
  font-size: ${e=>e.$narrow?`0.88em`:`1em`};

  /* Narrow cells use a shorter track, not a scaled-down touch target. */
  ${e=>e.$narrow&&`
    & button[aria-pressed] {
      flex-shrink: 0;
      width: 2.2rem;
    }
  `}
  padding: ${e=>e.$bare?`0`:`0.35rem 0.3rem 0.35rem 0.4rem`};
`,Et=O.div`
  align-items: start;
  background: ${e=>e.theme.color.surfaceSunken};
  border: 1px solid ${e=>e.theme.color.border};
  border-left: 3px solid ${e=>e.$accent};
  border-radius: ${e=>e.theme.radius.sm};
  column-gap: 0.3rem;
  display: grid;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  padding: 0.35rem 0.25rem 0.35rem 0.45rem;

  & > :first-child {
    align-items: center;
    display: flex;
    font-size: 0.88em;
    font-weight: 600;
    min-height: 1.9rem;
  }
`,Dt=O.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,Ot=O.div`
  color: ${e=>e.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;

  & > :not(:first-child) { text-align: center; }
`,kt=O.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));

  @container game-pane (max-width: 28rem) {
    grid-template-columns: ${e=>e.$paired?`repeat(auto-fill, minmax(min(100%, 4rem), 1fr))`:`repeat(5, minmax(0, 1fr))`};
  }
`,At=O.div`
  align-items: center;
  aspect-ratio: 1.25;
  background: ${e=>e.$on?`color-mix(in srgb, ${e.theme.color.good} 14%, ${e.theme.color.surface})`:e.theme.color.surface};
  border: 1px solid ${e=>e.$on?e.theme.color.good:e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 2px;
  justify-content: center;
  min-width: 0;
  padding: 2px;
`,jt=O.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,Mt=O.span`
  display: flex;
  gap: 4px;
`,Nt=O.button`
  align-items: center;
  background: none;
  border: 0;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color.textMuted};
  cursor: pointer;
  display: inline-flex;
  font: inherit;
  font-size: 0.72rem;
  gap: 2px;
  justify-content: center;
  min-height: 28px;
  min-width: 28px;
  padding: 0 2px;

  &::after {
    // Filled when on, a hollow ring when off: the state reads by shape too, not by colour alone.
    background: ${e=>e.$on?e.theme.color.good:`transparent`};
    border-radius: 50%;
    box-shadow: ${e=>e.$on?`none`:`inset 0 0 0 1.5px ${e.theme.color.borderStrong}`};
    content: '';
    display: inline-block;
    height: 8px;
    width: 8px;
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 1px;
  }
`,Pt=O.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,Ft=O.div`
  align-items: center;
  display: flex;
  /* $wrap (inline-action cells): when a long cost won't fit, the button drops to its own line
     instead of the name collapsing to an ellipsis — one line whenever it fits. */
  flex-wrap: ${e=>e.$wrap?`wrap`:`nowrap`};
  gap: 0.15rem;
  row-gap: 0.3rem;
  justify-content: space-between;
  min-height: 1.9rem;

  ${e=>e.$wrap&&`
    display: grid;
    grid-template-columns: ${e.$narrow?`minmax(0, 1fr)`:`minmax(0, 45fr) minmax(0, 55fr)`};
    column-gap: 0.4rem;
    ${e.$narrow?`& > span:first-child { position: absolute; }`:``}
  `}

  & > span:first-child {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

    ${e=>e.$wrap&&!e.$narrow&&`
      overflow: visible;
      text-overflow: clip;
      white-space: normal;
      overflow-wrap: anywhere;
    `}
  }
`,It=O.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  justify-content: flex-end;
  min-width: 0;

  & > span {
    margin-inline: 0;
  }
`,V=O.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.8em;
  font-weight: 400;
  margin-left: auto;
  white-space: nowrap;

  ${e=>e.$wide&&`
    margin-left: 0;
    min-width: 2.9em;
    text-align: right;
  `}
`,H=O.span`
  flex-shrink: 0;

  /* Wide rows: a fixed-width action column keeps the Switch at the same x on every row. */
  ${e=>!e.$narrow&&`
    min-width: 4.2rem;

    & > button {
      width: 100%;
    }
  `}

  & > button {
    min-width: 3.75rem;
    padding: 0.35em 0.5em;
  }

  /* Glyph dropped inline (colour already says upgrade vs unlock) so the name keeps its width. */
  & > button > :first-child {
    display: none;
  }

  ${e=>e.$narrow&&`
    flex-shrink: 0;
    /* Common minimum so a wide cost (1,000 PP) doesn't shift its row's interval/Switch columns. */
    min-width: 4.4rem;

    && > button {
      white-space: nowrap;
      width: 100%;
      font-size: 0.78rem;
      min-height: 28px;
      min-width: 0;
      padding: 0.15em 0.45em;
    }
  `}
`,U=O.div`
  & > button {
    min-width: 0;
    padding-left: 0.4em;
    padding-right: 0.4em;
    width: 100%;
  }

  ${e=>e.$narrow&&`
    & > button > :first-child {
      display: none;
    }

    /* Long costs (1.6e15 PP) wrap rather than ellipsize, so the price is never hidden. */
    & > button > span {
      overflow: visible;
      overflow-wrap: anywhere;
      white-space: normal;
    }
  `}
`,Lt=O.span`
  font-weight: 600;
  min-width: 0;
`,Rt=O.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,zt=O.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,W=O.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,Bt=O.button`
  background: none;
  border: 0;
  color: inherit;
  cursor: pointer;
  font: inherit;
  min-block-size: 44px;
  min-inline-size: 44px;
  overflow-wrap: anywhere;
  padding: 0;
  text-align: left;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,Vt=O.div`
  grid-column: 1 / -1;
  justify-self: stretch;
  min-width: 0;
  margin: 0.3rem 0 0;
`,Ht=O.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,G=O.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Ut=O(F)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-height: 44px;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,Wt=O.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,Gt=(e,t)=>Math.min(100,Math.round(e/t*100)),Kt=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=P();return(0,L.jsxs)(Ht,{children:[(0,L.jsx)(Wt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,L.jsxs)(L.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,L.jsx)(T,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},K=({name:e,icon:t,title:n})=>{let r=P();return(0,L.jsxs)(Wt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},q=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:s,icon:c,label:l,progressLabel:u})=>(0,L.jsxs)(Ut,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:s,type:`button`,$progress:Gt(r,n),$progressColor:t,children:[(0,L.jsx)(o,{children:c}),(0,L.jsx)(nt,{children:l}),(0,L.jsx)(T,{role:`progressbar`,"aria-label":u,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),qt=O(I)`
  height: 28px;

  &::after {
    top: 50%;
    transform: translateY(-50%);
  }
`,J=({ariaLabel:e,narrow:t=!1,bare:n=!1,inlineAction:r=!1,upgrades:i=!1,icon:a,name:o,label:s=o,owned:c,enabled:l=!0,onToggle:u,toggleLabel:d,statusTitle:f,title:p,subText:m,lockedBadge:h,lockedAction:g,ownedBadge:_,ownedAction:v})=>{let y=`${o} ${l?`active`:`paused`}`,b=i||!r?c?v:g:null,x=i?null:u,S=(0,L.jsxs)(L.Fragment,{children:[c&&m&&(0,L.jsx)(V,{$wide:!t,children:m}),r&&b&&(0,L.jsx)(H,{$narrow:t,children:b}),c&&x&&(0,L.jsx)(qt,{$on:l,"aria-label":d,"aria-pressed":l,onClick:x,title:`${l?`Pause`:`Resume`} ${d}`}),c&&!x&&_,i&&!c&&h]});return(0,L.jsxs)(Tt,{$bare:n,$narrow:t,"aria-label":e,title:p,children:[(0,L.jsxs)(Ft,{$narrow:t,$wrap:r,children:[(0,L.jsxs)(Lt,{children:[c&&x&&!a&&(0,L.jsx)(T,{role:`img`,"aria-label":y,children:l?`active `:`paused `}),a&&(c&&x?(0,L.jsx)(zt,{$dimmed:!l,role:`img`,"aria-label":y,title:f,children:a}):(0,L.jsx)(Rt,{children:a})),s]}),r?(0,L.jsx)(It,{"data-automation-controls":!0,children:S}):S]}),!r&&b&&(0,L.jsx)(U,{$narrow:t,children:b})]})},Jt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Pause or resume owned automations`},{id:`upgrades`,icon:`⏫`,label:`Upgrades`,ariaLabel:`open upgrade controls`,title:`Unlock and upgrade automations`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Yt=O.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Xt=O.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Zt=O(F)`
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`;function Qt({game:e}){let{state:t,actions:i}=e,o=P(),s=t.eons?.balance??0,c=({ariaLabel:e,cost:t,disabled:n,onClick:r,progressLabel:i})=>(0,L.jsx)(q,{ariaLabel:e,color:o.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:n,icon:`🏷️`,label:`${N(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:r,points:s,progressLabel:i}),l=e=>`${Number((e*100).toFixed(4))}%/s`,u=t.hyperscalerCount??0,d=y(t,`hyperscalerEfficiency`),p=r(t,`hyperscalerEfficiency`),m=e=>he(t,e),h=f(`hyperscalerEfficiency`,d),g=y(t,`eonAmplifier`),_=r(t,`eonAmplifier`),v=f(`eonAmplifier`,g),b=!!t.eonsUpgrades?.autoHyperscalerUnlocked,x=t.eonsUpgrades?.autoHyperscalerEnabled??!0,S=fe(u);return(0,L.jsxs)(z,{"aria-label":`kernels category`,children:[(0,L.jsx)(B,{children:`Kernel upgrades`}),(0,L.jsx)(Y,{onOpen:i?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:{stats:[[`Flops per second`,l(m(d)),`Per hyperscaler`]],note:`Hyperscalers survive Purge and Reboot. Their built-up boost resets on Purge, Scale Up or Overclock.`},icon:`☁`,name:`Hyperscaler`,value:`${u} owned · +${l(m(d))} each`,children:c({ariaLabel:`Buy hyperscaler for ${N(S)} Kernels`,cost:S,disabled:!a(t),onClick:i.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,L.jsx)(Y,{onOpen:i?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:{stats:[[`Per level`,l(n*xe(t,`hyperscalerRate`)),`Flops per second`],[`Level`,`${d} / ${de.hyperscalerEfficiency.maxLevel}`]]},icon:`⚙`,name:`Hyperscaler efficiency`,value:p?`Level ${d} (max)`:`+${l(m(d))} → +${l(m(d+1))} each`,children:p?(0,L.jsx)(K,{icon:`⚙`,name:`Hyperscaler efficiency`}):c({ariaLabel:`Buy hyperscaler efficiency for ${N(h)} Kernels`,cost:h,disabled:!lt(t,`hyperscalerEfficiency`),onClick:()=>i.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,L.jsx)(Y,{onOpen:i?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:{stats:[[`Per level`,`×10`,`Kernels per Reboot`],[`Level`,`${g} / ${de.eonAmplifier.maxLevel}`]]},icon:`🔆`,name:`Kernel amplifier`,value:_?`${N(M(t))} Kernels per Reboot (max)`:`${N(M(t))} → ${N(M({...t,eonsUpgrades:{...t.eonsUpgrades,eonAmplifierLevel:g+1}}))} Kernels per Reboot`,children:_?(0,L.jsx)(K,{icon:`🔆`,name:`Kernel amplifier`}):c({ariaLabel:`Buy kernel amplifier for ${N(v)} Kernels`,cost:v,disabled:!lt(t,`eonAmplifier`),onClick:()=>i.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,L.jsx)(Y,{onOpen:i?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:{stats:[[`Auto-buy`,`When affordable`],[`Purchase`,`Permanent`]],note:`Pause to save Kernels for other upgrades.`},icon:`🤖`,name:`Auto Hyperscaler`,value:b?null:`Buys hyperscalers for you`,children:b?(0,L.jsx)(qt,{$on:x,"aria-label":`Auto Hyperscaler`,"aria-pressed":x,onClick:()=>i.setAutoHyperscalerEnabled(!x),title:`${x?`Pause`:`Resume`} Auto Hyperscaler`}):c({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!C(t),onClick:i.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var $t=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,en=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,tn=e=>String(Number(e.toFixed(2))),nn=e=>`${Number((e/3600).toFixed(1))}h`,rn=e=>{let t=Ze(e+1);if(t>1)return`${N(Ze(e))} → ${N(t)} PP per digit`;let[n,r]=[A(e),A(e+1)];return`1 PP per ${N(n)} → ${N(r)} digit${r===1?``:`s`}`},Y=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=j(e??n,{title:n});return(0,L.jsxs)(St,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,L.jsxs)(W,{children:[(0,L.jsx)(Lt,{children:(0,L.jsxs)(Bt,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,L.jsx)(Rt,{children:t}),n]})}),r&&(0,L.jsx)(G,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,L.jsxs)(an,{"aria-label":`${n} description`,children:[r&&(0,L.jsx)(X,{children:r}),(0,L.jsx)(k,{...i})]}):(0,L.jsx)(Vt,{"aria-label":`${n} description`,children:(0,L.jsx)(k,{...i})}))]})},an=O.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,X=O.p`
  font-weight: 600;
  margin: 0;
`,on=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],sn=({game:e,ref:n,onTabChange:r,tabletSinglePage:a=!1,fullScreens:o=!1})=>{let{state:c,actions:f}=e,y=P(),{purge:C}=c,w=C.points??0,E=C.count??0,de=c.era?.count??0,fe=E===0,he=te(c),[ge,xe]=(0,vt.useState)(`automation`),[D,O]=(0,vt.useState)(null),k=We(c),A=c.prestigeDoublePpLevel??0,j=ye(A),M=!fe&&w>=j,Ze=!c.prestigeSpeedBonusUnlocked&&w>=1,nt=we(E,!0),it=!c.playtimeBonusUnlocked&&w>=100,lt=Oe(c),I=qe(c),R=Ue(I),ft=nn(oe(c)),pt=nn(oe({...c,sleepModeCapLevel:I+1})),ht=nn(Be),gt=!c.cacheWarmUnlocked&&w>=20,St=ue(c),It=De(c),V=$e(c),H=C.dividend?.level??0,U=Ee(C.dividend),Rt=U===null?H:H+1,{amount:zt,interval:W}=Ae(C.dividend,Math.max(1,H)),Bt=e=>Math.round(e*100/10),Vt=k?`Paused in Challenge`:W>0?`+${N(Qe(zt))} PP every ${W<60?`${N(W)}s`:rt(W)}`:`Complete a timed Purge`,Ht=Fe({...c,playtimeBonusUnlocked:!0}),G=p.some(e=>!!c.intro?.[e.autoFlagField]),Ut=c.computeAutoChargeEnabled??!0,Gt=c.intro?.computeAutoBoostEnabled??!0,qt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},Qt=qt(on,e=>e.owned(c)),an=qt(Te,e=>(c.autobuyers?.[e.id]??null)!==null||!!c.tierTickspeedAutobuyer?.[e.id]),X=E>=1||de>=1,sn=s(c),Z=[...Jt.filter(e=>e.id===`automation`?X||G:e.id===`upgrades`?X:X||sn)],Q=Z.some(e=>e.id===ge)?ge:Z[0]?.id;(0,vt.useEffect)(()=>(r?.(Q),()=>r?.(null)),[r,Q]);let $=b(Z,Q,xe,{inner:!0,dark:y.mode===`dark`});(0,vt.useImperativeHandle)(n,()=>({cycleTab(){Z.length<2||xe(e=>{let t=Z.findIndex(t=>t.id===e);return Z[(Math.max(t,0)+1)%Z.length].id})}}));let cn={upgrades:Xe(c)&&`automation upgrade available`,prestige:Ie(c)&&`prestige perk available`},ln=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,L.jsx)(q,{ariaLabel:n,color:`#34d399`,cost:t,disabled:he||w<t,icon:`⏫`,label:r??`${N(t)} PP`,onClick:i,points:w,progressLabel:a,title:o}),un=e=>re(c,e.id)?(0,L.jsxs)(F,{"aria-label":`Start challenge ${Ce(e)} to unlock ${e.target} speed upgrades${k?` (disabled: another challenge is active)`:``}`,disabled:!!k,onClick:()=>O(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,L.jsxs)(F,{"aria-label":`Challenge ${e.id} ${Ve(e).toLowerCase()}`,disabled:!0,title:Ve(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),dn=(e,t)=>{let n=Pe(e,t);return n&&!Ke(c,n.id)?n:null},fn=Te.every(e=>(c.autobuyers[e.id]??null)!==null&&!!c.tierTickspeedAutobuyer?.[e.id]),pn=()=>{let e=i(c),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:{stats:[[`Trigger`,`Reach the selected PP`],[`Needs`,`Overflow`]],note:`Manual Purge still works.`}},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:h,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:{stats:[[`Trigger`,`Selected time since last Purge`],[`Also needs`,`1 Googol Bytes`]]}},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:u,label:e=>e===0?`Off`:`×${e}`,details:{stats:[[`Trigger`,`Selected multiple of best PP`],[`Needs`,`Overflow`]],note:`Only Purges since the last Reboot count toward the record.`}}];return(0,L.jsx)(L.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,L.jsx)(Y,{onOpen:f?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,L.jsxs)(Yt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,L.jsx)(Zt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>f.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,L.jsx)(Xt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,L.jsx)(Zt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>f.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},mn=(e=!1)=>(0,L.jsxs)(xt,{"aria-label":e?`upgrades firmware page`:`automation firmware page`,children:[X&&(0,L.jsxs)(z,{"aria-label":`global automation category`,children:[(0,L.jsx)(B,{children:`Global Automation`}),(0,L.jsx)(Ct,{children:Qt.filter(t=>e||t.owned(c)).map(t=>{let n=t.owned(c),r=t.enabled(c),i=l(c,t.key),a=c.automationIntervalLevels?.[t.key]??0,o=a>=S(t.key),s=ct(t.key,a),u=Pe(`global`,t.key),d=u&&!Ke(c,u.id)?u:null;return(0,L.jsx)(J,{ariaLabel:`${t.name.toLowerCase()} row`,enabled:r,icon:t.icon,inlineAction:!0,upgrades:e,label:t.name.replace(/^Auto /,``),lockedBadge:(0,L.jsx)(Kt,{current:E,milestone:pe(t.key),progressLabel:`${t.name} unlock milestone progress`,subject:t.name,unit:`Purge`}),name:t.name,onToggle:()=>f[t.setEnabled](!r),owned:n,ownedAction:i?d?un(d):ln({maxed:o,cost:s,ariaLabel:`Upgrade ${t.name} speed to level ${a+1} for ${N(s)} Purge Points — interval ×0.9`,onClick:()=>f.buyAutomationIntervalUpgrade(t.key),progressLabel:`${t.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:t.statusTitle?.(r),subText:n?en(ce(c,t.key)*1e3):null,title:i&&o?`${t.name}: every ${$t(ce(c,t.key)*1e3)} (max)`:void 0,toggleLabel:`${t.name} automation`},t.key)})}),!e&&c.autoPurge!=null&&pn()]}),X&&(0,L.jsxs)(z,{"aria-label":`tier autobuyers category`,children:[(0,L.jsx)(B,{children:`Tier Autobuyers`}),!e&&fn?(0,L.jsx)(kt,{$paired:!0,"aria-label":`tier autobuyer tiles`,role:`group`,children:Te.map((e,t)=>{let n=c.autobuyersEnabled?.[e.id]??!0,r=c.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,L.jsxs)(At,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer controls`,children:[(0,L.jsx)(jt,{$color:y.tierAccents[t%y.tierAccents.length],children:(0,L.jsx)(wt,{tier:e})}),(0,L.jsxs)(Mt,{children:[(0,L.jsx)(T,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,L.jsx)(Nt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>f.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,L.jsx)(T,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,L.jsx)(Nt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>f.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,L.jsxs)(Dt,{children:[(0,L.jsxs)(Ot,{"aria-hidden":`true`,children:[(0,L.jsx)(`span`,{children:`Tier`}),(0,L.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,L.jsx)(`span`,{children:`🤖 Buy`})]}),an.map((t,n)=>{let r=(c.autobuyers[t.id]??null)!==null,i=c.autobuyersEnabled?.[t.id]??!0,a=g(t.id),o=c.autobuyerIntervalLevels?.[t.id]??0,s=o>=d(t.id),l=o>=ee(t.id),u=r?Le(c,t.id):1,p=ie(o,t.id),m=c.tierTickspeedAutobuyer?.[t.id]??!1,h=c.tierTickspeedAutobuyerEnabled?.[t.id]??!0,_=c.tierTickspeedIntervalLevels?.[t.id]??0,v=_>=tt(),b=Se(_,t.id),x=dn(`tierTickspeed`,t.id),S=dn(`tierAutobuyer`,t.id);return!e&&!m&&!r?null:(0,L.jsxs)(Et,{$accent:y.tierAccents[n%y.tierAccents.length],"aria-label":`${t.name} automation`,children:[(0,L.jsx)(wt,{tier:t}),e||m?(0,L.jsx)(J,{upgrades:e,ariaLabel:`${t.name} tickspeed autobuyer`,enabled:h,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,L.jsx)(Kt,{current:E,milestone:ve(t.id),progressLabel:`${t.name} tickspeed autobuyer milestone progress`,subject:`${t.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${t.name}'s tickspeed autobuyer`,onToggle:()=>f.setTierTickspeedAutobuyerEnabled(t.id,!h),owned:m,ownedAction:x?un(x):ln({maxed:v,cost:b,ariaLabel:`Upgrade ${t.name}'s tickspeed autobuyer speed to level ${_+1} for ${N(b)} Purge Points — interval ×0.9`,onClick:()=>f.buyTierTickspeedIntervalUpgrade(t.id),progressLabel:`${t.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:m?en(ot(c,t.id)*1e3):null,title:m&&v?`${t.name} tickspeed autobuyer: every ${$t(ot(c,t.id)*1e3)} (max)`:void 0,toggleLabel:`${t.name}'s tickspeed autobuyer`}):(0,L.jsx)(`span`,{}),e||r?(0,L.jsx)(J,{upgrades:e,ariaLabel:`${t.name} autobuyer`,enabled:i,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,L.jsx)(Kt,{current:E,milestone:a,progressLabel:`${t.name} autobuyer unlock milestone progress`,subject:`${t.name}'s autobuyer`,unit:`Purge`}),name:`${t.name}'s autobuyer`,onToggle:()=>f.setAutobuyerEnabled(t.id,!i),owned:r,ownedAction:S?un(S):ln({maxed:s,cost:p,ariaLabel:l?`Upgrade ${t.name}'s autobuyer to level ${o+1} for ${N(p)} Purge Points — doubles levels bought per attempt to up to ${u*2}`:`Upgrade ${t.name}'s autobuyer speed to level ${o+1} for ${N(p)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>f.buyAutobuyerIntervalUpgrade(t.id),progressLabel:`${t.name} autobuyer speed PP progress`,title:l?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:r?en(ne(c,t.id)*1e3)+(u>1?` · ×${u}`:``):null,title:r&&s?`${t.name} autobuyer: every ${$t(ne(c,t.id)*1e3)} · ${u}/buy (max)`:void 0,toggleLabel:`${t.name}'s autobuyer`}):(0,L.jsx)(`span`,{})]},t.id)})]})]}),!e&&(G||ze(c))&&(0,L.jsxs)(z,{"aria-label":`power automation category`,children:[(0,L.jsx)(B,{children:G?`Power Automation`:`Power`}),(0,L.jsxs)(Ct,{children:[G&&(0,L.jsx)(J,{ariaLabel:`auto-charge row`,enabled:Ut,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>f.setComputeAutoChargeEnabled(!Ut),owned:!0,statusTitle:Ut?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),G&&(0,L.jsx)(J,{ariaLabel:`auto boost row`,enabled:Gt,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>f.setComputeAutoBoostEnabled(!Gt),owned:!0,statusTitle:Gt?`If no Boost is running at login, use the default preset from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,L.jsxs)(Tt,{"aria-label":`default boost`,$fullWidth:!0,children:[(0,L.jsx)(Ft,{children:(0,L.jsx)(Lt,{children:`Default Boost`})}),(0,L.jsx)(_t,{onChange:f.setDefaultComputeBoostType,value:Je(c)})]})]})]}),c.computeFlops?.pageUnlocked&&(0,L.jsxs)(z,{"aria-label":`compute autobuyers category`,children:[(0,L.jsx)(B,{children:`Compute Autobuyers`}),(0,L.jsx)(kt,{"aria-label":`compute autobuyer tiles`,role:`group`,children:le.map(t=>{let n=(c.computeFlopsAutobuyers?.[t.id]??null)!==null;if(e===n)return null;let r=c.computeFlopsAutobuyersEnabled?.[t.id]??!0,i=`${t.name} (${t.outputLabel}) autobuyer`,a=_(t.id);return(0,L.jsxs)(At,{$on:n&&r,"aria-label":`${t.name} · ${t.outputLabel} autobuyer`,children:[(0,L.jsx)(jt,{$dimmed:!n,children:(0,L.jsx)(wt,{tier:t})}),n?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(T,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,L.jsx)(Nt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>f.setComputeFlopsAutobuyerEnabled(t.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:r?`on`:`paused`})]}):(0,L.jsx)(Pt,{children:(0,L.jsx)(Kt,{current:de,display:`🔒 R${a}`,milestone:a,progressLabel:`${t.name} (${t.outputLabel}) autobuyer unlock milestone progress`,subject:`${t.name} (${t.outputLabel}) autobuyer`,unit:`Reboot`})})]},t.id)})})]})]}),hn=()=>(0,L.jsxs)(xt,{"aria-label":`prestige firmware page`,children:[X&&(0,L.jsxs)(z,{"aria-label":`purge points category`,children:[(0,L.jsx)(B,{children:`Purge Points`}),[[c.prestigeSpeedBonusUnlocked?null:1,(0,L.jsx)(Y,{onOpen:f?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:{stats:[[`Base production`,`+10% per Purge`],[`Purchase`,`Permanent`]]},icon:`🚀`,name:`Speed bonus`,value:c.prestigeSpeedBonusUnlocked?`Production ×${tn(nt)}`:`Production ×1 → ×${tn(nt)}`,children:c.prestigeSpeedBonusUnlocked?(0,L.jsx)(K,{icon:`🚀`,name:`Speed bonus`}):(0,L.jsx)(q,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!Ze,icon:`🔓`,label:`${N(1)} PP`,onClick:f.buyPrestigeSpeedBonus,points:w,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[R,(0,L.jsx)(Y,{onOpen:f?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:{stats:[[`Per level`,`+${ht} away`],[`Cap`,nn(86400)]],note:`Offline progress runs at ${lt.speedMultiplier*100}% speed after ${lt.fullSpeedThresholdSeconds/60} min.`},icon:`😴`,name:`Sleep mode`,value:R===null?`Time away: up to ${ft}`:`Time away: up to ${ft} → ${pt}`,children:R===null?(0,L.jsx)(K,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,L.jsx)(q,{ariaLabel:`Buy Sleep mode level ${I+1} for ${N(R)} Purge Points — +${ht} of time away`,color:`#a78bfa`,cost:R,disabled:w<R,icon:`⏫`,label:`${N(R)} PP`,onClick:f.buySleepModeCapUpgrade,points:w,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[j,(0,L.jsx)(Y,{onOpen:f?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:{stats:[[`Until 1 digit per PP`,`½ digits needed`],[`After that`,`×2 PP per digit`]],note:`Counts all powers of ten. Claim at 1 Googol Bytes.`},icon:`✦`,name:`Compression`,value:rn(A),children:(0,L.jsx)(q,{ariaLabel:`Buy Compression level ${A+1} for ${N(j)} Purge Points — ${A<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:j,disabled:!M,icon:`⏫`,label:`${N(j)} PP`,onClick:f.buyPrestigeDoublePp,points:w,progressLabel:`Compression upgrade PP progress`})},`compression`)],...[[`scaleUp`,`Scale Up Tuning`,`↗`,je,[[`Per upgrade`,`+0.5× per Scale Up`],[`Cap`,`×5`]]],[`overclock`,`Overclock Tuning`,`⚡`,Ye,[[`Per upgrade`,`+1% per Overclock level`],[`Cap`,`+20%`],[`Effect`,`Stronger Accelerate`]]]].map(([e,t,n,r,i])=>{let a=at(c,e),o=et(c,e),s=t=>e===`overclock`?`+${Math.round((r(t)-1)*100)}%`:`×${r(t)}`,l=o===null?s(a):`${s(a)} → ${s(a+1)}`;return[o,(0,L.jsx)(Y,{onOpen:f?.recordTitleDescriptionOpened,ariaLabel:`${t} upgrade`,icon:n,name:t,value:l,details:{stats:i,note:`Does not apply in Challenges or Sprints.`},children:o===null?(0,L.jsx)(K,{icon:n,name:t,title:`${t} at its maximum`}):(0,L.jsx)(q,{ariaLabel:`Buy ${t} level ${a+1} for ${N(o)} Purge Points`,color:`#38bdf8`,cost:o,disabled:!Ne(c,e),icon:`⏫`,label:`${N(o)} PP`,onClick:()=>f.buyFactoryTuning(e),points:w,progressLabel:`${t} PP progress`})},e)]}),[V,(0,L.jsx)(Y,{onOpen:f?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:{stats:[[`Per level`,`1 Scale Up done`],[`Cap`,`10 Scale Ups`]],note:`Includes production bonuses. Applies after Purge, Restart, Overclock or Reboot. Not in Challenges or Sprints.`},icon:`⏩`,name:`Scale Up Head Start`,value:It?`${It} completed at start`:`Skip the first Scale Up`,children:V===null?(0,L.jsx)(K,{icon:`⏩`,name:`Scale Up Head Start`}):(0,L.jsx)(q,{ariaLabel:`Buy Scale Up Head Start level ${It+1} for ${N(V)} Purge Points`,color:y.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:V,disabled:!_e(c),icon:`⏩`,label:`${N(V)} PP`,onClick:f.buyScaleUpHeadStart,points:w,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[U,H>0&&(0,L.jsx)(Y,{onOpen:f?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:{stats:[[`Free first level`,`16 lifetime Purges`],[`Per level`,`+10 percentage points`,`Up to 100%`],[`Payday`,`Every shortest Purge interval`]],note:`Pays whole PP only, rounded down each interval. Manual, automatic and offline-assisted Purges count; Challenges and events do not.`},icon:`📈`,name:`Purge Dividend`,value:`${Bt(Math.max(1,H))}% · ${Vt}`,children:U===null?(0,L.jsx)(K,{icon:`📈`,name:`Purge Dividend`}):(0,L.jsx)(q,{ariaLabel:`Buy Purge Dividend ${Bt(Rt)}% for ${N(U)} Purge Points`,color:`#22c55e`,cost:U,disabled:!Me(c),icon:`🔓`,label:`${N(U)} PP`,onClick:f.buyPurgeDividend,points:w,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[c.autobuyerJumpStartUnlocked?null:20,(0,L.jsx)(Y,{onOpen:f?.recordTitleDescriptionOpened,ariaLabel:`autobuyer jump start upgrade`,details:{stats:[[`First generator`,`No autobuyer wait`],[`Later buys`,`Normal interval`]],note:`Requires an active autobuyer, an untouched tier, and enough Bytes. Does not apply in Challenges or Sprints.`},icon:`⚡`,name:`Autobuyer Jump Start`,value:`Instant first autobuy`,children:c.autobuyerJumpStartUnlocked?(0,L.jsx)(K,{icon:`⚡`,name:`Autobuyer Jump Start`}):(0,L.jsx)(q,{ariaLabel:`Unlock Autobuyer Jump Start for 20 Purge Points`,color:y.mode===`dark`?`#fbbf24`:`#b45309`,cost:20,disabled:!He(c),icon:`🔓`,label:`20 PP`,onClick:f.buyAutobuyerJumpStart,points:w,progressLabel:`Autobuyer Jump Start PP progress`})},`jump-start`)],[c.cacheWarmUnlocked?null:20,(0,L.jsx)(Y,{onOpen:f?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:{stats:[[`Starts at level 1`,St.name],[`Purchase`,`Permanent`]],note:`Uses your highest unlocked Storage pool, even without disks. Applies after Purge, Scale Up, Overclock, challenge exit or Reboot, not inside Challenges.`},icon:`🔥`,name:`Cache Warm`,value:c.cacheWarmUnlocked?`Runs start with ${St.symbol} level 1 done`:`Start runs with ${St.symbol} level 1 done`,children:c.cacheWarmUnlocked?(0,L.jsx)(K,{icon:`🔥`,name:`Cache Warm`}):(0,L.jsx)(q,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!gt,icon:`🔓`,label:`${N(20)} PP`,onClick:f.buyCacheWarm,points:w,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[c.playtimeBonusUnlocked?null:100,(0,L.jsx)(Y,{onOpen:f?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:{stats:[[`Production`,`+1% per active hour`],[`Purchase`,`Permanent`]],note:`Offline, background and hidden-tab time do not count.`},icon:`⏱`,name:`Playtime bonus`,value:c.playtimeBonusUnlocked?`Production ×${tn(Ht)}`:`+1% production per hour played`,children:c.playtimeBonusUnlocked?(0,L.jsx)(K,{icon:`⏱`,name:`Playtime bonus`}):(0,L.jsx)(q,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!it,icon:`🔓`,label:`${N(100)} PP`,onClick:f.buyPlaytimeBonus,points:w,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(c.autoPurge!=null||Re(c))&&(0,L.jsx)(Y,{onOpen:f?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:{stats:[[`Production`,`Continues past 1 Googol Bytes`],[`Unlock`,`Auto Purge ≤ 1s`]],note:`Purge manually whenever you want to claim PP.`},icon:`♾`,name:`Overflow mode`,value:Re(c)?null:`Keep producing past 1 Googol Bytes`,children:Re(c)?(0,L.jsx)(K,{icon:`♾`,name:`Overflow mode`}):(0,L.jsx)(Wt,{$color:y.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,L.jsxs)(z,{"aria-label":`purchasing category`,children:[(0,L.jsx)(B,{children:`Purchasing`}),(0,L.jsx)(Y,{onOpen:f?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:{stats:[[`Bytes`,`Buy up to the end of this level`,`Default`],[`Bits`,`Buy 1 unit at a time`,`Overrides Buy Max`]],note:`Autobuyers follow this mode without changing their interval. Set per device.`},icon:`🛒`,name:`Buy mode`,children:(0,L.jsx)(mt,{game:e})}),(sn||X)&&(0,L.jsx)(Y,{onOpen:f?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:{stats:[[`Per purchase`,`Max affordable levels`],[`Setting`,`Per device`]],note:`Factory buys full levels; finish any partial level separately. Unlock with Click fast, buy max.`},icon:`⏭`,name:`Buy max`,value:s(c)?null:`Locked: earn the Click fast, buy max achievement`,children:s(c)?(0,L.jsx)(dt,{game:e}):null})]})]}),gn=Q===`prestige`,_n=e=>({automation:()=>mn(!1),upgrades:()=>mn(!0),prestige:hn})[e]?.(),vn=o?Ge(c):null,yn=(e,n=!1)=>{let r=Z.find(t=>t.id===e);if(!r)return null;let i=t=>{let n=m(Z,e,t);return n&&{...n,title:n.label}},a=Z.findIndex(t=>t.id===e),o={currentAttention:vn[e],previousAttention:be(vn,Z.slice(0,a).map(e=>e.id)),nextAttention:be(vn,Z.slice(a+1).map(e=>e.id)),previous:i(-1),next:i(1),onNavigate:n?void 0:$.navigateAdjacent,focusSource:!n&&$.keyboardLanding?.id===e?$.keyboardLanding.source:null,clearFocus:$.clearKeyboardLanding};return(0,L.jsx)(ae.Provider,{value:o,children:(0,L.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,L.jsx)(me,{title:r.label,icon:r.icon,children:X&&(0,L.jsxs)(t,{"aria-label":`purge points display`,children:[`✦ `,N(w),` PP`]})}),_n(e),n&&(0,L.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,L.jsx)(v,{enabled:a&&gn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,L.jsxs)(yt,{ref:$.ref,"data-swipe-views":$.enabled?!0:void 0,children:[o?(0,L.jsx)(st,{swipe:$,renderPreview:e=>yn(e,!0),children:yn(Q)}):(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(me,{title:`Firmware Upgrades`,children:X&&(0,L.jsxs)(t,{"aria-label":`purge points display`,children:[`✦ `,N(w),` PP`]})}),(0,L.jsx)(ke,{label:`firmware view`,onChange:xe,tabs:Z.map(e=>({...e,adornment:cn[e.id]&&(0,L.jsx)(bt,{"aria-label":cn[e.id]})})),value:Q}),(0,L.jsx)(st,{swipe:$,renderPreview:e=>(0,L.jsxs)(L.Fragment,{children:[_n(e),(0,L.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:_n(Q)})]}),(0,L.jsx)(se,{swipe:$,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,L.jsx)(ut,{def:D?x.find(e=>e.id===D):null,onCancel:()=>O(null),onConfirm:()=>{f.enterChallenge(D),O(null)},state:c})]})})};export{Qt as KernelUpgrades,Jt as PERKS_TABS,sn as default};