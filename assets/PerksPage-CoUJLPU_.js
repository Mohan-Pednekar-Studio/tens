import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$ as t,$n as n,Ai as r,An as i,Ar as a,Bi as o,Ca as s,Ci as c,Cr as l,Di as u,Fn as d,Fr as f,Gi as p,Hi as m,I as h,In as g,Ir as _,K as v,Ki as y,L as b,Ln as x,Mn as ee,Mr as te,Nn as ne,Nr as re,Oi as S,Pn as ie,Q as ae,Qr as oe,R as se,Rn as ce,Sa as le,Si as ue,Sr as de,Ti as C,Ur as w,Vi as fe,Vn as pe,Vr as T,W as E,Wr as D,Xr as O,Yr as me,Z as he,Zn as ge,Zr as _e,_n as ve,_r as ye,at as be,ci as xe,cn as Se,cr as Ce,di as k,dr as we,ea as Te,ei as Ee,en as De,et as Oe,fr as ke,gi as Ae,gn as je,gr as Me,ha as Ne,hi as Pe,hn as Fe,hr as Ie,ir as Le,it as Re,jn as ze,jr as Be,k as A,ki as j,ln as Ve,lr as He,mi as Ue,mn as We,mr as Ge,nr as Ke,nt as qe,oi as Je,pa as Ye,q as Xe,ra as M,ri as N,rt as Ze,sr as Qe,ti as $e,ui as et,ur as tt,vr as nt,wi as rt,wr as it,xa as at,xn as ot,xr as st,ya as P,z as ct,zi as lt,zn as ut}from"./index-CuoMMDE7.js";import{t as dt}from"./Switch-CLZrT-iT.js";import{t as ft}from"./FactoryTab-CmndgmnA.js";var F=r(),pt=({game:e})=>{if(!Be(e.state))return null;let t=!!e.buyMaxMode;return(0,F.jsx)(dt,{$on:t,"aria-label":`Buy max mode`,"aria-pressed":t,onClick:()=>e.setBuyMaxMode(!t),title:t?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},mt=P.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,I=P(C)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&at`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,ht=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],gt=({game:e})=>(0,F.jsx)(mt,{role:`group`,"aria-label":`buy mode`,children:ht.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,F.jsx)(I,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),_t=P.div`
  display: grid;
  gap: clamp(0.2rem, 1.2vw, 0.4rem);
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,vt=P(C)`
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

  ${e=>e.$selected&&at`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,yt=({value:e,onChange:t})=>(0,F.jsx)(_t,{role:`group`,"aria-label":`default boost preference`,children:Object.keys(m).map(n=>{let r=De[n],i=e===n;return(0,F.jsxs)(vt,{"aria-label":`set default boost to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Default boost: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:[(0,F.jsx)(`span`,{"aria-hidden":`true`,children:r.icon}),(0,F.jsx)(`span`,{children:r.label})]},`auto-${n}`)})}),L=e(s(),1),bt=P.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,xt=P.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,St=P.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,R=P(E)`
  gap: 0.4rem;
`,z=P.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,Ct=P.div`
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
`,wt=P.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(min(100%, ${e=>e.$narrow?`4.75rem`:`18.5rem`}), 1fr));
`,Tt=({tier:e})=>(0,F.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,F.jsx)(j,{children:e.name}),(0,F.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),Et=P.div`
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
`,Dt=P.div`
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
`,Ot=P.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,kt=P.div`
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
`,At=P.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));

  @container game-pane (max-width: 28rem) {
    grid-template-columns: ${e=>e.$paired?`repeat(auto-fill, minmax(min(100%, 4rem), 1fr))`:`repeat(5, minmax(0, 1fr))`};
  }
`,jt=P.div`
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
`,Mt=P.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,Nt=P.span`
  display: flex;
  gap: 4px;
`,Pt=P.button`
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
`,Ft=P.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,It=P.div`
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
`,Lt=P.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  justify-content: flex-end;
  min-width: 0;

  & > span {
    margin-inline: 0;
  }
`,Rt=P.span`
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
`,B=P.span`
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
`,V=P.div`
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
`,zt=P.span`
  font-weight: 600;
  min-width: 0;
`,H=P.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,Bt=P.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,Vt=P.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,U=P.button`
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
`,Ht=P.div`
  grid-column: 1 / -1;
  justify-self: stretch;
  min-width: 0;
  margin: 0.3rem 0 0;
`,Ut=P.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Wt=P.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,W=P(C)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-height: 44px;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,Gt=P.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,Kt=(e,t)=>Math.min(100,Math.round(e/t*100)),qt=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=le();return(0,F.jsxs)(Ut,{children:[(0,F.jsx)(Gt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,F.jsxs)(F.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,F.jsx)(j,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},G=({name:e,icon:t,title:n})=>{let r=le();return(0,F.jsxs)(Gt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},K=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:o,icon:s,label:c,progressLabel:l})=>(0,F.jsxs)(W,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:o,type:`button`,$progress:Kt(r,n),$progressColor:t,children:[(0,F.jsx)(u,{children:s}),(0,F.jsx)(S,{children:c}),(0,F.jsx)(j,{role:`progressbar`,"aria-label":l,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),q=P(dt)`
  height: 28px;

  &::after {
    top: 50%;
    transform: translateY(-50%);
  }
`,J=({ariaLabel:e,narrow:t=!1,bare:n=!1,inlineAction:r=!1,upgrades:i=!1,icon:a,name:o,label:s=o,owned:c,enabled:l=!0,onToggle:u,toggleLabel:d,statusTitle:f,title:p,subText:m,lockedBadge:h,lockedAction:g,ownedBadge:_,ownedAction:v})=>{let y=`${o} ${l?`active`:`paused`}`,b=i||!r?c?v:g:null,x=i?null:u,ee=(0,F.jsxs)(F.Fragment,{children:[c&&m&&(0,F.jsx)(Rt,{$wide:!t,children:m}),r&&b&&(0,F.jsx)(B,{$narrow:t,children:b}),c&&x&&(0,F.jsx)(q,{$on:l,"aria-label":d,"aria-pressed":l,onClick:x,title:`${l?`Pause`:`Resume`} ${d}`}),c&&!x&&_,i&&!c&&h]});return(0,F.jsxs)(Et,{$bare:n,$narrow:t,"aria-label":e,title:p,children:[(0,F.jsxs)(It,{$narrow:t,$wrap:r,children:[(0,F.jsxs)(zt,{children:[c&&x&&!a&&(0,F.jsx)(j,{role:`img`,"aria-label":y,children:l?`active `:`paused `}),a&&(c&&x?(0,F.jsx)(Bt,{$dimmed:!l,role:`img`,"aria-label":y,title:f,children:a}):(0,F.jsx)(H,{children:a})),s]}),r?(0,F.jsx)(Lt,{"data-automation-controls":!0,children:ee}):ee]}),!r&&b&&(0,F.jsx)(V,{$narrow:t,children:b})]})},Jt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Pause or resume owned automations`},{id:`upgrades`,icon:`⏫`,label:`Upgrades`,ariaLabel:`open upgrades`,title:`Unlock and upgrade automations`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Yt=P.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Xt=P.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Zt=P(C)`
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`;function Qt({game:e}){let{state:t,actions:n}=e,r=le(),i=t.eons?.balance??0,a=({ariaLabel:e,cost:t,disabled:n,onClick:a,progressLabel:o})=>(0,F.jsx)(K,{ariaLabel:e,color:r.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:n,icon:`🏷️`,label:`${k(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:a,points:i,progressLabel:o}),o=e=>`${Number((e*100).toFixed(4))}%/s`,s=t.hyperscalerCount??0,c=O(t,`hyperscalerEfficiency`),l=N(t,`hyperscalerEfficiency`),u=e=>$e(t,e),d=me(`hyperscalerEfficiency`,c),f=O(t,`eonAmplifier`),p=N(t,`eonAmplifier`),m=me(`eonAmplifier`,f),h=!!t.eonsUpgrades?.autoHyperscalerUnlocked,g=t.eonsUpgrades?.autoHyperscalerEnabled??!0,_=Ee(s);return(0,F.jsxs)(R,{"aria-label":`kernels category`,children:[(0,F.jsx)(z,{children:`Kernel upgrades`}),(0,F.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:{stats:[[`Flops per second`,o(u(c)),`Per hyperscaler`]],note:`Hyperscalers survive Purge and Reboot. Their built-up boost resets on Purge, Scale Up or Overclock.`},icon:`☁`,name:`Hyperscaler`,value:`${s} owned · +${o(u(c))} each`,children:a({ariaLabel:`Buy hyperscaler for ${k(_)} Kernels`,cost:_,disabled:!D(t),onClick:n.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,F.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:{stats:[[`Per level`,o(M*rt(t,`hyperscalerRate`)),`Flops per second`],[`Level`,`${c} / ${Te.hyperscalerEfficiency.maxLevel}`]]},icon:`⚙`,name:`Hyperscaler efficiency`,value:l?`Level ${c} (max)`:`+${o(u(c))} → +${o(u(c+1))} each`,children:l?(0,F.jsx)(G,{icon:`⚙`,name:`Hyperscaler efficiency`}):a({ariaLabel:`Buy hyperscaler efficiency for ${k(d)} Kernels`,cost:d,disabled:!w(t,`hyperscalerEfficiency`),onClick:()=>n.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,F.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:{stats:[[`Per level`,`×10`,`Kernels per Reboot`],[`Level`,`${f} / ${Te.eonAmplifier.maxLevel}`]]},icon:`🔆`,name:`Kernel amplifier`,value:p?`${k(_e(t))} Kernels per Reboot (max)`:`${k(_e(t))} → ${k(_e({...t,eonsUpgrades:{...t.eonsUpgrades,eonAmplifierLevel:f+1}}))} Kernels per Reboot`,children:p?(0,F.jsx)(G,{icon:`🔆`,name:`Kernel amplifier`}):a({ariaLabel:`Buy kernel amplifier for ${k(m)} Kernels`,cost:m,disabled:!w(t,`eonAmplifier`),onClick:()=>n.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,F.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:{stats:[[`Auto-buy`,`When affordable`],[`Purchase`,`Permanent`]],note:`Pause to save Kernels for other upgrades.`},icon:`🤖`,name:`Auto Hyperscaler`,value:h?null:`Buys hyperscalers for you`,children:h?(0,F.jsx)(q,{$on:g,"aria-label":`Auto Hyperscaler`,"aria-pressed":g,onClick:()=>n.setAutoHyperscalerEnabled(!g),title:`${g?`Pause`:`Resume`} Auto Hyperscaler`}):a({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!T(t),onClick:n.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var $t=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,en=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,tn=e=>String(Number(e.toFixed(2))),nn=e=>`${Number((e/3600).toFixed(1))}h`,rn=e=>{let t=we(e+1);if(t>1)return`${k(we(e))} → ${k(t)} PP per digit`;let[n,r]=[tt(e),tt(e+1)];return`1 PP per ${k(n)} → ${k(r)} digit${r===1?``:`s`}`},Y=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=Xe(e??n,{title:n});return(0,F.jsxs)(Ct,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,F.jsxs)(Vt,{children:[(0,F.jsx)(zt,{children:(0,F.jsxs)(U,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,F.jsx)(H,{children:t}),n]})}),r&&(0,F.jsx)(Wt,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,F.jsxs)(an,{"aria-label":`${n} description`,children:[r&&(0,F.jsx)(on,{children:r}),(0,F.jsx)(A,{...i})]}):(0,F.jsx)(Ht,{"aria-label":`${n} description`,children:(0,F.jsx)(A,{...i})}))]})},an=P.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,on=P.p`
  font-weight: 600;
  margin: 0;
`,sn=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],X=({game:e,ref:r,onTabChange:s,tabletSinglePage:u=!1,fullScreens:m=!1})=>{let{state:S,actions:w}=e,T=le(),{purge:E}=S,D=E.points??0,O=E.count??0,me=S.era?.count??0,_e=O===0,we=_(S),[Te,Ee]=(0,L.useState)(`automation`),[De,A]=(0,L.useState)(null),Xe=Je(S),M=S.prestigeDoublePpLevel??0,N=He(M),$e=!_e&&D>=N,tt=!S.prestigeSpeedBonusUnlocked&&D>=1,at=ke(O,!0,S),P=!S.playtimeBonusUnlocked&&D>=100,dt=Le(S),mt=ye(S),I=nt(mt),ht=nn(Ke(S)),_t=nn(Ke({...S,sleepModeCapLevel:mt+1})),vt=nn(Ye),Ct=!S.cacheWarmUnlocked&&D>=20,Lt=pe(S),Rt=Ie(S),B=Ge(S),V=E.dividend?.level??0,H=Pe(E.dividend),Bt=H===null?V:V+1,{amount:Vt,interval:U}=Ae(E.dividend,Math.max(1,V)),Ht=e=>Math.round(e*100/10),Ut=Xe?`Paused in Challenge`:U>0?`+${k(Ue(Vt))} PP every ${U<60?`${k(U)}s`:ot(U)}`:`Complete a timed Purge`,Wt=Ce({...S,playtimeBonusUnlocked:!0}),W=y.some(e=>!!S.intro?.[e.autoFlagField]),Kt=S.computeAutoChargeEnabled??!0,q=S.intro?.computeAutoBoostEnabled??!0,Qt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},an=Qt(sn,e=>e.owned(S)),on=Qt(Ne,e=>(S.autobuyers?.[e.id]??null)!==null||!!S.tierTickspeedAutobuyer?.[e.id]),X=O>=1||me>=1,cn=Be(S),Z=[...Jt.filter(e=>e.id===`automation`?X||W:e.id===`upgrades`?X:X||cn)],Q=Z.some(e=>e.id===Te)?Te:Z[0]?.id;(0,L.useEffect)(()=>(s?.(Q),()=>s?.(null)),[s,Q]);let $=b(Z,Q,Ee,{inner:!0,dark:T.mode===`dark`});(0,L.useImperativeHandle)(r,()=>({cycleTab(){Z.length<2||Ee(e=>{let t=Z.findIndex(t=>t.id===e);return Z[(Math.max(t,0)+1)%Z.length].id})}}));let ln={upgrades:Ze(S)&&`automation upgrade available`,prestige:Re(S)&&`prestige perk available`},un=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,F.jsx)(K,{ariaLabel:n,color:`#34d399`,cost:t,disabled:we||D<t,icon:`⏫`,label:r??`${k(t)} PP`,onClick:i,points:D,progressLabel:a,title:o}),dn=e=>te(S,e.id)?(0,F.jsxs)(C,{"aria-label":`Start challenge ${Se(e)} to unlock ${e.target} speed upgrades${Xe?` (disabled: another challenge is active)`:``}`,disabled:!!Xe,onClick:()=>A(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,F.jsxs)(C,{"aria-label":`Challenge ${e.id} ${Ve(e).toLowerCase()}`,disabled:!0,title:Ve(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),fn=(e,t)=>{let n=xe(e,t);return n&&!et(S,n.id)?n:null},pn=Ne.every(e=>(S.autobuyers[e.id]??null)!==null&&!!S.tierTickspeedAutobuyer?.[e.id]),mn=()=>{let e=i(S),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:{stats:[[`Trigger`,`Reach the selected PP`],[`Needs`,`Overflow`]],note:`Manual Purge still works.`}},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:o,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:{stats:[[`Trigger`,`Selected time since last Purge`],[`Also needs`,`1 Googol Bytes`]]}},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:lt,label:e=>e===0?`Off`:`×${e}`,details:{stats:[[`Trigger`,`Selected multiple of best PP`],[`Needs`,`Overflow`]],note:`Only Purges since the last Reboot count toward the record.`}}];return(0,F.jsx)(F.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,F.jsx)(Y,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,F.jsxs)(Yt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,F.jsx)(Zt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>w.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,F.jsx)(Xt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,F.jsx)(Zt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>w.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},hn=(e=!1)=>(0,F.jsxs)(St,{"aria-label":e?`upgrades firmware page`:`automation firmware page`,children:[X&&(0,F.jsxs)(R,{"aria-label":`global automation category`,children:[(0,F.jsx)(z,{children:`Global Automation`}),(0,F.jsx)(wt,{children:an.filter(t=>e||t.owned(S)).map(t=>{let r=t.owned(S),i=t.enabled(S),o=a(S,t.key),s=S.automationIntervalLevels?.[t.key]??0,c=s>=x(t.key),l=ut(t.key,s),u=xe(`global`,t.key),d=u&&!et(S,u.id)?u:null;return(0,F.jsx)(J,{ariaLabel:`${t.name.toLowerCase()} row`,enabled:i,icon:t.icon,inlineAction:!0,upgrades:e,label:t.name.replace(/^Auto /,``),lockedBadge:(0,F.jsx)(qt,{current:O,milestone:n(t.key),progressLabel:`${t.name} unlock milestone progress`,subject:t.name,unit:`Purge`}),name:t.name,onToggle:()=>w[t.setEnabled](!i),owned:r,ownedAction:o?d?dn(d):un({maxed:c,cost:l,ariaLabel:`Upgrade ${t.name} speed to level ${s+1} for ${k(l)} Purge Points — interval ×0.9`,onClick:()=>w.buyAutomationIntervalUpgrade(t.key),progressLabel:`${t.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:t.statusTitle?.(i),subText:r?en(ce(S,t.key)*1e3):null,title:o&&c?`${t.name}: every ${$t(ce(S,t.key)*1e3)} (max)`:void 0,toggleLabel:`${t.name} automation`},t.key)})}),!e&&S.autoPurge!=null&&mn()]}),X&&(0,F.jsxs)(R,{"aria-label":`tier autobuyers category`,children:[(0,F.jsx)(z,{children:`Tier Autobuyers`}),!e&&pn?(0,F.jsx)(At,{$paired:!0,"aria-label":`tier autobuyer tiles`,role:`group`,children:Ne.map((e,t)=>{let n=S.autobuyersEnabled?.[e.id]??!0,r=S.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,F.jsxs)(jt,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer controls`,children:[(0,F.jsx)(Mt,{$color:T.tierAccents[t%T.tierAccents.length],children:(0,F.jsx)(Tt,{tier:e})}),(0,F.jsxs)(Nt,{children:[(0,F.jsx)(j,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,F.jsx)(Pt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>w.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,F.jsx)(j,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,F.jsx)(Pt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>w.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,F.jsxs)(Ot,{children:[(0,F.jsxs)(kt,{"aria-hidden":`true`,children:[(0,F.jsx)(`span`,{children:`Tier`}),(0,F.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,F.jsx)(`span`,{children:`🤖 Buy`})]}),on.map((t,n)=>{let r=(S.autobuyers[t.id]??null)!==null,i=S.autobuyersEnabled?.[t.id]??!0,a=g(t.id),o=S.autobuyerIntervalLevels?.[t.id]??0,s=o>=d(t.id),c=o>=ee(t.id),u=r?ze(S,t.id):1,f=ie(o,t.id),p=S.tierTickspeedAutobuyer?.[t.id]??!1,m=S.tierTickspeedAutobuyerEnabled?.[t.id]??!0,h=S.tierTickspeedIntervalLevels?.[t.id]??0,_=h>=de(),v=it(h,t.id),y=fn(`tierTickspeed`,t.id),b=fn(`tierAutobuyer`,t.id);return!e&&!p&&!r?null:(0,F.jsxs)(Dt,{$accent:T.tierAccents[n%T.tierAccents.length],"aria-label":`${t.name} automation`,children:[(0,F.jsx)(Tt,{tier:t}),e||p?(0,F.jsx)(J,{upgrades:e,ariaLabel:`${t.name} tickspeed autobuyer`,enabled:m,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,F.jsx)(qt,{current:O,milestone:st(t.id),progressLabel:`${t.name} tickspeed autobuyer milestone progress`,subject:`${t.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${t.name}'s tickspeed autobuyer`,onToggle:()=>w.setTierTickspeedAutobuyerEnabled(t.id,!m),owned:p,ownedAction:y?dn(y):un({maxed:_,cost:v,ariaLabel:`Upgrade ${t.name}'s tickspeed autobuyer speed to level ${h+1} for ${k(v)} Purge Points — interval ×0.9`,onClick:()=>w.buyTierTickspeedIntervalUpgrade(t.id),progressLabel:`${t.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:p?en(l(S,t.id)*1e3):null,title:p&&_?`${t.name} tickspeed autobuyer: every ${$t(l(S,t.id)*1e3)} (max)`:void 0,toggleLabel:`${t.name}'s tickspeed autobuyer`}):(0,F.jsx)(`span`,{}),e||r?(0,F.jsx)(J,{upgrades:e,ariaLabel:`${t.name} autobuyer`,enabled:i,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,F.jsx)(qt,{current:O,milestone:a,progressLabel:`${t.name} autobuyer unlock milestone progress`,subject:`${t.name}'s autobuyer`,unit:`Purge`}),name:`${t.name}'s autobuyer`,onToggle:()=>w.setAutobuyerEnabled(t.id,!i),owned:r,ownedAction:b?dn(b):un({maxed:s,cost:f,ariaLabel:c?`Upgrade ${t.name}'s autobuyer to level ${o+1} for ${k(f)} Purge Points — doubles levels bought per attempt to up to ${u*2}`:`Upgrade ${t.name}'s autobuyer speed to level ${o+1} for ${k(f)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>w.buyAutobuyerIntervalUpgrade(t.id),progressLabel:`${t.name} autobuyer speed PP progress`,title:c?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:r?en(ne(S,t.id)*1e3)+(u>1?` · ×${u}`:``):null,title:r&&s?`${t.name} autobuyer: every ${$t(ne(S,t.id)*1e3)} · ${u}/buy (max)`:void 0,toggleLabel:`${t.name}'s autobuyer`}):(0,F.jsx)(`span`,{})]},t.id)})]})]}),!e&&(W||re(S))&&(0,F.jsxs)(R,{"aria-label":`power automation category`,children:[(0,F.jsx)(z,{children:W?`Power Automation`:`Power`}),(0,F.jsxs)(wt,{children:[W&&(0,F.jsx)(J,{ariaLabel:`auto-charge row`,enabled:Kt,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>w.setComputeAutoChargeEnabled(!Kt),owned:!0,statusTitle:Kt?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),W&&(0,F.jsx)(J,{ariaLabel:`auto boost row`,enabled:q,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>w.setComputeAutoBoostEnabled(!q),owned:!0,statusTitle:q?`If no Boost is running at login, use the default preset from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,F.jsxs)(Et,{"aria-label":`default boost`,$fullWidth:!0,children:[(0,F.jsx)(It,{children:(0,F.jsx)(zt,{children:`Default Boost`})}),(0,F.jsx)(yt,{onChange:w.setDefaultComputeBoostType,value:ge(S)})]})]})]}),S.computeFlops?.pageUnlocked&&(0,F.jsxs)(R,{"aria-label":`compute autobuyers category`,children:[(0,F.jsx)(z,{children:`Compute Autobuyers`}),(0,F.jsx)(At,{"aria-label":`compute autobuyer tiles`,role:`group`,children:p.map(t=>{let n=(S.computeFlopsAutobuyers?.[t.id]??null)!==null;if(e===n)return null;let r=S.computeFlopsAutobuyersEnabled?.[t.id]??!0,i=`${t.name} (${t.outputLabel}) autobuyer`,a=oe(t.id);return(0,F.jsxs)(jt,{$on:n&&r,"aria-label":`${t.name} · ${t.outputLabel} autobuyer`,children:[(0,F.jsx)(Mt,{$dimmed:!n,children:(0,F.jsx)(Tt,{tier:t})}),n?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(j,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,F.jsx)(Pt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>w.setComputeFlopsAutobuyerEnabled(t.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:r?`on`:`paused`})]}):(0,F.jsx)(Ft,{children:(0,F.jsx)(qt,{current:me,display:`🔒 R${a}`,milestone:a,progressLabel:`${t.name} (${t.outputLabel}) autobuyer unlock milestone progress`,subject:`${t.name} (${t.outputLabel}) autobuyer`,unit:`Reboot`})})]},t.id)})})]})]}),gn=()=>(0,F.jsxs)(St,{"aria-label":`prestige firmware page`,children:[X&&(0,F.jsxs)(R,{"aria-label":`purge points category`,children:[(0,F.jsx)(z,{children:`Purge Points`}),[[S.prestigeSpeedBonusUnlocked?null:1,(0,F.jsx)(Y,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:{stats:[[`Base production`,`+10% per Purge`],...rt(S,`purgeSpeedBonus`)>0?[[`Achievement rewards`,`+${tn(rt(S,`purgeSpeedBonus`))}`]]:[],[`Purchase`,`Permanent`]]},icon:`🚀`,name:`Speed bonus`,value:S.prestigeSpeedBonusUnlocked?`Production ×${tn(at)}`:`Production ×1 → ×${tn(at)}`,children:S.prestigeSpeedBonusUnlocked?(0,F.jsx)(G,{icon:`🚀`,name:`Speed bonus`}):(0,F.jsx)(K,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!tt,icon:`🔓`,label:`${k(1)} PP`,onClick:w.buyPrestigeSpeedBonus,points:D,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[I,(0,F.jsx)(Y,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:{stats:[[`Per level`,`+${vt} away`],[`Cap`,nn(86400)]],note:`Offline progress runs at ${dt.speedMultiplier*100}% speed after ${dt.fullSpeedThresholdSeconds/60} min.`},icon:`😴`,name:`Sleep mode`,value:I===null?`Time away: up to ${ht}`:`Time away: up to ${ht} → ${_t}`,children:I===null?(0,F.jsx)(G,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,F.jsx)(K,{ariaLabel:`Buy Sleep mode level ${mt+1} for ${k(I)} Purge Points — +${vt} of time away`,color:`#a78bfa`,cost:I,disabled:D<I,icon:`⏫`,label:`${k(I)} PP`,onClick:w.buySleepModeCapUpgrade,points:D,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[N,(0,F.jsx)(Y,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:{stats:[[`Until 1 digit per PP`,`½ digits needed`],[`After that`,`×2 PP per digit`]],note:`Counts all powers of ten. Claim at 1 Googol Bytes.`},icon:`✦`,name:`Compression`,value:rn(M),children:(0,F.jsx)(K,{ariaLabel:`Buy Compression level ${M+1} for ${k(N)} Purge Points — ${M<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:N,disabled:!$e,icon:`⏫`,label:`${k(N)} PP`,onClick:w.buyPrestigeDoublePp,points:D,progressLabel:`Compression upgrade PP progress`})},`compression`)],...[[`scaleUp`,`Scale Up Tuning`,`↗`,Me,[[`Per upgrade`,`+0.5× per Scale Up`],[`Cap`,`×5`]]],[`overclock`,`Overclock Tuning`,`⚡`,Qe,[[`Per upgrade`,`+1% per Overclock level`],[`Cap`,`+20%`],[`Effect`,`Stronger Accelerate`]]]].map(([e,t,n,r,i])=>{let a=c(S,e),o=ue(S,e),s=t=>e===`overclock`?`+${Math.round((r(t)-1)*100)}%`:`×${r(t)}`,l=o===null?s(a):`${s(a)} → ${s(a+1)}`;return[o,(0,F.jsx)(Y,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`${t} upgrade`,icon:n,name:t,value:l,details:{stats:i,note:`Does not apply in Challenges or Sprints.`},children:o===null?(0,F.jsx)(G,{icon:n,name:t,title:`${t} at its maximum`}):(0,F.jsx)(K,{ariaLabel:`Buy ${t} level ${a+1} for ${k(o)} Purge Points`,color:`#38bdf8`,cost:o,disabled:!Fe(S,e),icon:`⏫`,label:`${k(o)} PP`,onClick:()=>w.buyFactoryTuning(e),points:D,progressLabel:`${t} PP progress`})},e)]}),[B,(0,F.jsx)(Y,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:{stats:[[`Per level`,`1 Scale Up done`],[`Cap`,`10 Scale Ups`]],note:`Includes production bonuses. Applies after Purge, Restart, Overclock or Reboot. Not in Challenges or Sprints.`},icon:`⏩`,name:`Scale Up Head Start`,value:Rt?`${Rt} completed at start`:`Skip the first Scale Up`,children:B===null?(0,F.jsx)(G,{icon:`⏩`,name:`Scale Up Head Start`}):(0,F.jsx)(K,{ariaLabel:`Buy Scale Up Head Start level ${Rt+1} for ${k(B)} Purge Points`,color:T.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:B,disabled:!ve(S),icon:`⏩`,label:`${k(B)} PP`,onClick:w.buyScaleUpHeadStart,points:D,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[H,V>0&&(0,F.jsx)(Y,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:{stats:[[`Free first level`,`16 lifetime Purges`],[`Per level`,`+10 percentage points`,`Up to 100%`],[`Payday`,`Every shortest Purge interval`]],note:`Pays whole PP only, rounded down each interval. Manual, automatic and offline-assisted Purges count; Challenges and events do not.`},icon:`📈`,name:`Purge Dividend`,value:`${Ht(Math.max(1,V))}% · ${Ut}`,children:H===null?(0,F.jsx)(G,{icon:`📈`,name:`Purge Dividend`}):(0,F.jsx)(K,{ariaLabel:`Buy Purge Dividend ${Ht(Bt)}% for ${k(H)} Purge Points`,color:`#22c55e`,cost:H,disabled:!je(S),icon:`🔓`,label:`${k(H)} PP`,onClick:w.buyPurgeDividend,points:D,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[S.autobuyerJumpStartUnlocked?null:20,(0,F.jsx)(Y,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`autobuyer jump start upgrade`,details:{stats:[[`First generator`,`No autobuyer wait`],[`Later buys`,`Normal interval`]],note:`Requires an active autobuyer, an untouched tier, and enough Bytes. Does not apply in Challenges or Sprints.`},icon:`⚡`,name:`Autobuyer Jump Start`,value:`Instant first autobuy`,children:S.autobuyerJumpStartUnlocked?(0,F.jsx)(G,{icon:`⚡`,name:`Autobuyer Jump Start`}):(0,F.jsx)(K,{ariaLabel:`Unlock Autobuyer Jump Start for 20 Purge Points`,color:T.mode===`dark`?`#fbbf24`:`#b45309`,cost:20,disabled:!We(S),icon:`🔓`,label:`20 PP`,onClick:w.buyAutobuyerJumpStart,points:D,progressLabel:`Autobuyer Jump Start PP progress`})},`jump-start`)],[S.cacheWarmUnlocked?null:20,(0,F.jsx)(Y,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:{stats:[[`Starts at level 1`,Lt.name],[`Purchase`,`Permanent`]],note:`Uses your highest unlocked Storage pool, even without disks. Applies after Purge, Scale Up, Overclock, challenge exit or Reboot, not inside Challenges.`},icon:`🔥`,name:`Cache Warm`,value:S.cacheWarmUnlocked?`Runs start with ${Lt.symbol} level 1 done`:`Start runs with ${Lt.symbol} level 1 done`,children:S.cacheWarmUnlocked?(0,F.jsx)(G,{icon:`🔥`,name:`Cache Warm`}):(0,F.jsx)(K,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!Ct,icon:`🔓`,label:`${k(20)} PP`,onClick:w.buyCacheWarm,points:D,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[S.playtimeBonusUnlocked?null:100,(0,F.jsx)(Y,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:{stats:[[`Production`,`+1% per active hour`],[`Purchase`,`Permanent`]],note:`Offline, background and hidden-tab time do not count.`},icon:`⏱`,name:`Playtime bonus`,value:S.playtimeBonusUnlocked?`Production ×${tn(Wt)}`:`+1% production per hour played`,children:S.playtimeBonusUnlocked?(0,F.jsx)(G,{icon:`⏱`,name:`Playtime bonus`}):(0,F.jsx)(K,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!P,icon:`🔓`,label:`${k(100)} PP`,onClick:w.buyPlaytimeBonus,points:D,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(S.autoPurge!=null||f(S))&&(0,F.jsx)(Y,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:{stats:[[`Production`,`Continues past 1 Googol Bytes`],[`Unlock`,`Purchased Auto Purge ≤ 1s`]],note:`Purge manually whenever you want to claim PP.`},icon:`♾`,name:`Overflow mode`,value:f(S)?null:`Keep producing past 1 Googol Bytes`,children:f(S)?(0,F.jsx)(G,{icon:`♾`,name:`Overflow mode`}):(0,F.jsx)(Gt,{$color:T.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Upgrade Auto Purge to 1 s before achievement bonuses`,children:`♾ 🔒`})})]}),(0,F.jsxs)(R,{"aria-label":`purchasing category`,children:[(0,F.jsx)(z,{children:`Purchasing`}),(0,F.jsx)(Y,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:{stats:[[`Bytes`,`Buy up to the end of this level`,`Default`],[`Bits`,`Buy 1 unit at a time`,`Overrides Buy Max`]],note:`Autobuyers follow this mode without changing their interval. Set per device.`},icon:`🛒`,name:`Buy mode`,children:(0,F.jsx)(gt,{game:e})}),(cn||X)&&(0,F.jsx)(Y,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:{stats:[[`Per purchase`,`Max affordable levels`],[`Setting`,`Per device`]],note:`Factory buys full levels; finish any partial level separately. Unlock with Click fast, buy max.`},icon:`⏭`,name:`Buy max`,value:Be(S)?null:`Locked: earn the Click fast, buy max achievement`,children:Be(S)?(0,F.jsx)(pt,{game:e}):null})]})]}),_n=Q===`prestige`,vn=e=>({automation:()=>hn(!1),upgrades:()=>hn(!0),prestige:gn})[e]?.(),yn=m?qe(S):null,bn=(e,n=!1)=>{let r=Z.find(t=>t.id===e);if(!r)return null;let i=t=>{let n=h(Z,e,t);return n&&{...n,title:n.label}},a=Z.findIndex(t=>t.id===e),o={currentAttention:yn[e],previousAttention:be(yn,Z.slice(0,a).map(e=>e.id)),nextAttention:be(yn,Z.slice(a+1).map(e=>e.id)),previous:i(-1),next:i(1),onNavigate:n?void 0:$.navigateAdjacent,focusSource:!n&&$.keyboardLanding?.id===e?$.keyboardLanding.source:null,clearFocus:$.clearKeyboardLanding};return(0,F.jsx)(ae.Provider,{value:o,children:(0,F.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,F.jsx)(he,{title:r.label,icon:r.icon,children:X&&(0,F.jsxs)(t,{"aria-label":`purge points display`,children:[`✦ `,k(D),` PP`]})}),vn(e),n&&(0,F.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,F.jsx)(v,{enabled:u&&_n,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,F.jsxs)(bt,{ref:$.ref,"data-swipe-views":$.enabled?!0:void 0,children:[m?(0,F.jsx)(ct,{swipe:$,renderPreview:e=>bn(e,!0),children:bn(Q)}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(he,{title:`Firmware Upgrades`,children:X&&(0,F.jsxs)(t,{"aria-label":`purge points display`,children:[`✦ `,k(D),` PP`]})}),(0,F.jsx)(Oe,{label:`firmware view`,onChange:Ee,tabs:Z.map(e=>({...e,adornment:ln[e.id]&&(0,F.jsx)(xt,{"aria-label":ln[e.id]})})),value:Q}),(0,F.jsx)(ct,{swipe:$,renderPreview:e=>(0,F.jsxs)(F.Fragment,{children:[vn(e),(0,F.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:vn(Q)})]}),(0,F.jsx)(se,{swipe:$,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,F.jsx)(ft,{def:De?fe.find(e=>e.id===De):null,onCancel:()=>A(null),onConfirm:()=>{w.enterChallenge(De),A(null)},state:S})]})})};export{Qt as KernelUpgrades,Jt as PERKS_TABS,X as default};