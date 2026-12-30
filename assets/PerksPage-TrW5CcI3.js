import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$ as t,$n as n,Ai as r,An as i,Ar as a,Bi as o,Ca as s,Ci as c,Cr as l,Di as u,Fn as d,Fr as f,Gi as p,Hi as m,I as h,In as g,Ir as _,K as ee,Ki as v,L as y,Ln as b,Mn as te,Mr as ne,Nn as re,Nr as ie,Oi as x,Pn as ae,Q as oe,Qr as se,R as ce,Rn as le,Sa as ue,Si as de,Sr as fe,Ti as S,Ur as C,Vi as pe,Vn as me,Vr as w,W as T,Wr as E,Xr as D,Yr as he,Z as ge,Zn as _e,Zr as O,_n as ve,_r as ye,at as be,ci as xe,cn as Se,cr as Ce,di as k,dr as we,ea as Te,ei as Ee,en as De,et as Oe,fr as ke,gi as Ae,gn as je,gr as Me,ha as Ne,hi as Pe,hn as Fe,hr as Ie,ir as Le,it as Re,jn as ze,jr as Be,k as A,ki as j,ln as Ve,lr as He,mi as Ue,mn as We,mr as Ge,nr as Ke,nt as qe,oi as Je,pa as Ye,q as Xe,ra as M,ri as N,rt as Ze,sr as Qe,ti as $e,ui as et,ur as tt,vr as nt,wi as rt,wr as it,xa as at,xn as ot,xr as st,ya as P,z as ct,zi as lt,zn as ut}from"./index-DfzFkcvD.js";import{t as F}from"./Switch-tZZm7wEs.js";import{t as dt}from"./FactoryTab-Dz6lX6yn.js";var I=r(),ft=({game:e})=>{if(!Be(e.state))return null;let t=!!e.buyMaxMode;return(0,I.jsx)(F,{$on:t,"aria-label":`Buy max mode`,"aria-pressed":t,onClick:()=>e.setBuyMaxMode(!t),title:t?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},L=P.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,pt=P(S)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&at`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,mt=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],ht=({game:e})=>(0,I.jsx)(L,{role:`group`,"aria-label":`buy mode`,children:mt.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,I.jsx)(pt,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),gt=P.div`
  display: grid;
  gap: clamp(0.2rem, 1.2vw, 0.4rem);
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,_t=P(S)`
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
`,vt=({value:e,onChange:t})=>(0,I.jsx)(gt,{role:`group`,"aria-label":`default boost preference`,children:Object.keys(m).map(n=>{let r=De[n],i=e===n;return(0,I.jsxs)(_t,{"aria-label":`set default boost to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Default boost: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:[(0,I.jsx)(`span`,{"aria-hidden":`true`,children:r.icon}),(0,I.jsx)(`span`,{children:r.label})]},`auto-${n}`)})}),yt=e(s(),1),bt=P.main`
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
`,R=P(T)`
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
`,Tt=({tier:e})=>(0,I.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,I.jsx)(j,{children:e.name}),(0,I.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),Et=P.div`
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
`,B=P.span`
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
`,V=P.span`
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
`,H=P.div`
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
`,Rt=P.span`
  font-weight: 600;
  min-width: 0;
`,zt=P.span.attrs({"aria-hidden":!0})`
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
`,U=P.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,Vt=P.button`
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
`,W=P.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Wt=P(S)`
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
`,Kt=(e,t)=>Math.min(100,Math.round(e/t*100)),G=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=ue();return(0,I.jsxs)(Ut,{children:[(0,I.jsx)(Gt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,I.jsxs)(I.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,I.jsx)(j,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},K=({name:e,icon:t,title:n})=>{let r=ue();return(0,I.jsxs)(Gt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},q=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:o,icon:s,label:c,progressLabel:l})=>(0,I.jsxs)(Wt,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:o,type:`button`,$progress:Kt(r,n),$progressColor:t,children:[(0,I.jsx)(u,{children:s}),(0,I.jsx)(x,{children:c}),(0,I.jsx)(j,{role:`progressbar`,"aria-label":l,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),qt=P(F)`
  height: 28px;

  &::after {
    top: 50%;
    transform: translateY(-50%);
  }
`,J=({ariaLabel:e,narrow:t=!1,bare:n=!1,inlineAction:r=!1,upgrades:i=!1,icon:a,name:o,label:s=o,owned:c,enabled:l=!0,onToggle:u,toggleLabel:d,statusTitle:f,title:p,subText:m,lockedBadge:h,lockedAction:g,ownedBadge:_,ownedAction:ee})=>{let v=`${o} ${l?`active`:`paused`}`,y=i||!r?c?ee:g:null,b=i?null:u,te=(0,I.jsxs)(I.Fragment,{children:[c&&m&&(0,I.jsx)(B,{$wide:!t,children:m}),r&&y&&(0,I.jsx)(V,{$narrow:t,children:y}),c&&b&&(0,I.jsx)(qt,{$on:l,"aria-label":d,"aria-pressed":l,onClick:b,title:`${l?`Pause`:`Resume`} ${d}`}),c&&!b&&_,i&&!c&&h]});return(0,I.jsxs)(Et,{$bare:n,$narrow:t,"aria-label":e,title:p,children:[(0,I.jsxs)(It,{$narrow:t,$wrap:r,children:[(0,I.jsxs)(Rt,{children:[c&&b&&!a&&(0,I.jsx)(j,{role:`img`,"aria-label":v,children:l?`active `:`paused `}),a&&(c&&b?(0,I.jsx)(Bt,{$dimmed:!l,role:`img`,"aria-label":v,title:f,children:a}):(0,I.jsx)(zt,{children:a})),s]}),r?(0,I.jsx)(Lt,{"data-automation-controls":!0,children:te}):te]}),!r&&y&&(0,I.jsx)(H,{$narrow:t,children:y})]})},Jt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Pause or resume owned automations`},{id:`upgrades`,icon:`⏫`,label:`Upgrades`,ariaLabel:`open upgrades`,title:`Unlock and upgrade automations`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Yt=P.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Xt=P.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Zt=P(S)`
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`;function Qt({game:e}){let{state:t,actions:n}=e,r=ue(),i=t.eons?.balance??0,a=({ariaLabel:e,cost:t,disabled:n,onClick:a,progressLabel:o})=>(0,I.jsx)(q,{ariaLabel:e,color:r.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:n,icon:`🏷️`,label:`${k(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:a,points:i,progressLabel:o}),o=e=>`${Number((e*100).toFixed(4))}%/s`,s=t.hyperscalerCount??0,c=D(t,`hyperscalerEfficiency`),l=N(t,`hyperscalerEfficiency`),u=e=>$e(t,e),d=he(`hyperscalerEfficiency`,c),f=D(t,`eonAmplifier`),p=N(t,`eonAmplifier`),m=he(`eonAmplifier`,f),h=!!t.eonsUpgrades?.autoHyperscalerUnlocked,g=t.eonsUpgrades?.autoHyperscalerEnabled??!0,_=Ee(s);return(0,I.jsxs)(R,{"aria-label":`kernels category`,children:[(0,I.jsx)(z,{children:`Kernel upgrades`}),(0,I.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:{stats:[[`Flops per second`,o(u(c)),`Per hyperscaler`]],note:`Hyperscalers survive Purge and Reboot. Their built-up boost resets on Purge, Scale Up or Overclock.`},icon:`☁`,name:`Hyperscaler`,value:`${s} owned · +${o(u(c))} each`,children:a({ariaLabel:`Buy hyperscaler for ${k(_)} Kernels`,cost:_,disabled:!E(t),onClick:n.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,I.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:{stats:[[`Per level`,o(M*rt(t,`hyperscalerRate`)),`Flops per second`],[`Level`,`${c} / ${Te.hyperscalerEfficiency.maxLevel}`]]},icon:`⚙`,name:`Hyperscaler efficiency`,value:l?`Level ${c} (max)`:`+${o(u(c))} → +${o(u(c+1))} each`,children:l?(0,I.jsx)(K,{icon:`⚙`,name:`Hyperscaler efficiency`}):a({ariaLabel:`Buy hyperscaler efficiency for ${k(d)} Kernels`,cost:d,disabled:!C(t,`hyperscalerEfficiency`),onClick:()=>n.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,I.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:{stats:[[`Per level`,`×10`,`Kernels per Reboot`],[`Level`,`${f} / ${Te.eonAmplifier.maxLevel}`]]},icon:`🔆`,name:`Kernel amplifier`,value:p?`${k(O(t))} Kernels per Reboot (max)`:`${k(O(t))} → ${k(O({...t,eonsUpgrades:{...t.eonsUpgrades,eonAmplifierLevel:f+1}}))} Kernels per Reboot`,children:p?(0,I.jsx)(K,{icon:`🔆`,name:`Kernel amplifier`}):a({ariaLabel:`Buy kernel amplifier for ${k(m)} Kernels`,cost:m,disabled:!C(t,`eonAmplifier`),onClick:()=>n.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,I.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:{stats:[[`Auto-buy`,`When affordable`],[`Purchase`,`Permanent`]],note:`Pause to save Kernels for other upgrades.`},icon:`🤖`,name:`Auto Hyperscaler`,value:h?null:`Buys hyperscalers for you`,children:h?(0,I.jsx)(qt,{$on:g,"aria-label":`Auto Hyperscaler`,"aria-pressed":g,onClick:()=>n.setAutoHyperscalerEnabled(!g),title:`${g?`Pause`:`Resume`} Auto Hyperscaler`}):a({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!w(t),onClick:n.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var $t=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,en=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,tn=e=>String(Number(e.toFixed(2))),nn=e=>`${Number((e/3600).toFixed(1))}h`,rn=e=>{let t=we(e+1);if(t>1)return`${k(we(e))} → ${k(t)} PP per digit`;let[n,r]=[tt(e),tt(e+1)];return`1 PP per ${k(n)} → ${k(r)} digit${r===1?``:`s`}`},Y=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=Xe(e??n,{title:n});return(0,I.jsxs)(Ct,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,I.jsxs)(U,{children:[(0,I.jsx)(Rt,{children:(0,I.jsxs)(Vt,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,I.jsx)(zt,{children:t}),n]})}),r&&(0,I.jsx)(W,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,I.jsxs)(an,{"aria-label":`${n} description`,children:[r&&(0,I.jsx)(X,{children:r}),(0,I.jsx)(A,{...i})]}):(0,I.jsx)(Ht,{"aria-label":`${n} description`,children:(0,I.jsx)(A,{...i})}))]})},an=P.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,X=P.p`
  font-weight: 600;
  margin: 0;
`,on=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],sn=({game:e,ref:r,onTabChange:s,tabletSinglePage:u=!1,fullScreens:m=!1})=>{let{state:x,actions:C}=e,w=ue(),{purge:T}=x,E=T.points??0,D=T.count??0,he=x.era?.count??0,O=D===0,we=_(x),[Te,Ee]=(0,yt.useState)(`automation`),[De,A]=(0,yt.useState)(null),Xe=Je(x),M=x.prestigeDoublePpLevel??0,N=He(M),$e=!O&&E>=N,tt=!x.prestigeSpeedBonusUnlocked&&E>=1,rt=ke(D,!0),at=!x.playtimeBonusUnlocked&&E>=100,P=Le(x),F=ye(x),L=nt(F),pt=nn(Ke(x)),mt=nn(Ke({...x,sleepModeCapLevel:F+1})),gt=nn(Ye),_t=!x.cacheWarmUnlocked&&E>=20,Ct=me(x),Lt=Ie(x),B=Ge(x),V=T.dividend?.level??0,H=Pe(T.dividend),zt=H===null?V:V+1,{amount:Bt,interval:U}=Ae(T.dividend,Math.max(1,V)),Vt=e=>Math.round(e*100/10),Ht=Xe?`Paused in Challenge`:U>0?`+${k(Ue(Bt))} PP every ${U<60?`${k(U)}s`:ot(U)}`:`Complete a timed Purge`,Ut=Ce({...x,playtimeBonusUnlocked:!0}),W=v.some(e=>!!x.intro?.[e.autoFlagField]),Wt=x.computeAutoChargeEnabled??!0,Kt=x.intro?.computeAutoBoostEnabled??!0,qt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},Qt=qt(on,e=>e.owned(x)),an=qt(Ne,e=>(x.autobuyers?.[e.id]??null)!==null||!!x.tierTickspeedAutobuyer?.[e.id]),X=D>=1||he>=1,sn=Be(x),Z=[...Jt.filter(e=>e.id===`automation`?X||W:e.id===`upgrades`?X:X||sn)],Q=Z.some(e=>e.id===Te)?Te:Z[0]?.id;(0,yt.useEffect)(()=>(s?.(Q),()=>s?.(null)),[s,Q]);let $=y(Z,Q,Ee,{inner:!0,dark:w.mode===`dark`});(0,yt.useImperativeHandle)(r,()=>({cycleTab(){Z.length<2||Ee(e=>{let t=Z.findIndex(t=>t.id===e);return Z[(Math.max(t,0)+1)%Z.length].id})}}));let cn={upgrades:Ze(x)&&`automation upgrade available`,prestige:Re(x)&&`prestige perk available`},ln=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,I.jsx)(q,{ariaLabel:n,color:`#34d399`,cost:t,disabled:we||E<t,icon:`⏫`,label:r??`${k(t)} PP`,onClick:i,points:E,progressLabel:a,title:o}),un=e=>ne(x,e.id)?(0,I.jsxs)(S,{"aria-label":`Start challenge ${Se(e)} to unlock ${e.target} speed upgrades${Xe?` (disabled: another challenge is active)`:``}`,disabled:!!Xe,onClick:()=>A(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,I.jsxs)(S,{"aria-label":`Challenge ${e.id} ${Ve(e).toLowerCase()}`,disabled:!0,title:Ve(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),dn=(e,t)=>{let n=xe(e,t);return n&&!et(x,n.id)?n:null},fn=Ne.every(e=>(x.autobuyers[e.id]??null)!==null&&!!x.tierTickspeedAutobuyer?.[e.id]),pn=()=>{let e=i(x),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:{stats:[[`Trigger`,`Reach the selected PP`],[`Needs`,`Overflow`]],note:`Manual Purge still works.`}},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:o,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:{stats:[[`Trigger`,`Selected time since last Purge`],[`Also needs`,`1 Googol Bytes`]]}},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:lt,label:e=>e===0?`Off`:`×${e}`,details:{stats:[[`Trigger`,`Selected multiple of best PP`],[`Needs`,`Overflow`]],note:`Only Purges since the last Reboot count toward the record.`}}];return(0,I.jsx)(I.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,I.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,I.jsxs)(Yt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,I.jsx)(Zt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>C.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,I.jsx)(Xt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,I.jsx)(Zt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>C.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},mn=(e=!1)=>(0,I.jsxs)(St,{"aria-label":e?`upgrades firmware page`:`automation firmware page`,children:[X&&(0,I.jsxs)(R,{"aria-label":`global automation category`,children:[(0,I.jsx)(z,{children:`Global Automation`}),(0,I.jsx)(wt,{children:Qt.filter(t=>e||t.owned(x)).map(t=>{let r=t.owned(x),i=t.enabled(x),o=a(x,t.key),s=x.automationIntervalLevels?.[t.key]??0,c=s>=b(t.key),l=ut(t.key,s),u=xe(`global`,t.key),d=u&&!et(x,u.id)?u:null;return(0,I.jsx)(J,{ariaLabel:`${t.name.toLowerCase()} row`,enabled:i,icon:t.icon,inlineAction:!0,upgrades:e,label:t.name.replace(/^Auto /,``),lockedBadge:(0,I.jsx)(G,{current:D,milestone:n(t.key),progressLabel:`${t.name} unlock milestone progress`,subject:t.name,unit:`Purge`}),name:t.name,onToggle:()=>C[t.setEnabled](!i),owned:r,ownedAction:o?d?un(d):ln({maxed:c,cost:l,ariaLabel:`Upgrade ${t.name} speed to level ${s+1} for ${k(l)} Purge Points — interval ×0.9`,onClick:()=>C.buyAutomationIntervalUpgrade(t.key),progressLabel:`${t.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:t.statusTitle?.(i),subText:r?en(le(x,t.key)*1e3):null,title:o&&c?`${t.name}: every ${$t(le(x,t.key)*1e3)} (max)`:void 0,toggleLabel:`${t.name} automation`},t.key)})}),!e&&x.autoPurge!=null&&pn()]}),X&&(0,I.jsxs)(R,{"aria-label":`tier autobuyers category`,children:[(0,I.jsx)(z,{children:`Tier Autobuyers`}),!e&&fn?(0,I.jsx)(At,{$paired:!0,"aria-label":`tier autobuyer tiles`,role:`group`,children:Ne.map((e,t)=>{let n=x.autobuyersEnabled?.[e.id]??!0,r=x.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,I.jsxs)(jt,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer controls`,children:[(0,I.jsx)(Mt,{$color:w.tierAccents[t%w.tierAccents.length],children:(0,I.jsx)(Tt,{tier:e})}),(0,I.jsxs)(Nt,{children:[(0,I.jsx)(j,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,I.jsx)(Pt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>C.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,I.jsx)(j,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,I.jsx)(Pt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>C.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,I.jsxs)(Ot,{children:[(0,I.jsxs)(kt,{"aria-hidden":`true`,children:[(0,I.jsx)(`span`,{children:`Tier`}),(0,I.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,I.jsx)(`span`,{children:`🤖 Buy`})]}),an.map((t,n)=>{let r=(x.autobuyers[t.id]??null)!==null,i=x.autobuyersEnabled?.[t.id]??!0,a=g(t.id),o=x.autobuyerIntervalLevels?.[t.id]??0,s=o>=d(t.id),c=o>=te(t.id),u=r?ze(x,t.id):1,f=ae(o,t.id),p=x.tierTickspeedAutobuyer?.[t.id]??!1,m=x.tierTickspeedAutobuyerEnabled?.[t.id]??!0,h=x.tierTickspeedIntervalLevels?.[t.id]??0,_=h>=fe(),ee=it(h,t.id),v=dn(`tierTickspeed`,t.id),y=dn(`tierAutobuyer`,t.id);return!e&&!p&&!r?null:(0,I.jsxs)(Dt,{$accent:w.tierAccents[n%w.tierAccents.length],"aria-label":`${t.name} automation`,children:[(0,I.jsx)(Tt,{tier:t}),e||p?(0,I.jsx)(J,{upgrades:e,ariaLabel:`${t.name} tickspeed autobuyer`,enabled:m,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,I.jsx)(G,{current:D,milestone:st(t.id),progressLabel:`${t.name} tickspeed autobuyer milestone progress`,subject:`${t.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${t.name}'s tickspeed autobuyer`,onToggle:()=>C.setTierTickspeedAutobuyerEnabled(t.id,!m),owned:p,ownedAction:v?un(v):ln({maxed:_,cost:ee,ariaLabel:`Upgrade ${t.name}'s tickspeed autobuyer speed to level ${h+1} for ${k(ee)} Purge Points — interval ×0.9`,onClick:()=>C.buyTierTickspeedIntervalUpgrade(t.id),progressLabel:`${t.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:p?en(l(x,t.id)*1e3):null,title:p&&_?`${t.name} tickspeed autobuyer: every ${$t(l(x,t.id)*1e3)} (max)`:void 0,toggleLabel:`${t.name}'s tickspeed autobuyer`}):(0,I.jsx)(`span`,{}),e||r?(0,I.jsx)(J,{upgrades:e,ariaLabel:`${t.name} autobuyer`,enabled:i,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,I.jsx)(G,{current:D,milestone:a,progressLabel:`${t.name} autobuyer unlock milestone progress`,subject:`${t.name}'s autobuyer`,unit:`Purge`}),name:`${t.name}'s autobuyer`,onToggle:()=>C.setAutobuyerEnabled(t.id,!i),owned:r,ownedAction:y?un(y):ln({maxed:s,cost:f,ariaLabel:c?`Upgrade ${t.name}'s autobuyer to level ${o+1} for ${k(f)} Purge Points — doubles levels bought per attempt to up to ${u*2}`:`Upgrade ${t.name}'s autobuyer speed to level ${o+1} for ${k(f)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>C.buyAutobuyerIntervalUpgrade(t.id),progressLabel:`${t.name} autobuyer speed PP progress`,title:c?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:r?en(re(x,t.id)*1e3)+(u>1?` · ×${u}`:``):null,title:r&&s?`${t.name} autobuyer: every ${$t(re(x,t.id)*1e3)} · ${u}/buy (max)`:void 0,toggleLabel:`${t.name}'s autobuyer`}):(0,I.jsx)(`span`,{})]},t.id)})]})]}),!e&&(W||ie(x))&&(0,I.jsxs)(R,{"aria-label":`power automation category`,children:[(0,I.jsx)(z,{children:W?`Power Automation`:`Power`}),(0,I.jsxs)(wt,{children:[W&&(0,I.jsx)(J,{ariaLabel:`auto-charge row`,enabled:Wt,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>C.setComputeAutoChargeEnabled(!Wt),owned:!0,statusTitle:Wt?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),W&&(0,I.jsx)(J,{ariaLabel:`auto boost row`,enabled:Kt,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>C.setComputeAutoBoostEnabled(!Kt),owned:!0,statusTitle:Kt?`If no Boost is running at login, use the default preset from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,I.jsxs)(Et,{"aria-label":`default boost`,$fullWidth:!0,children:[(0,I.jsx)(It,{children:(0,I.jsx)(Rt,{children:`Default Boost`})}),(0,I.jsx)(vt,{onChange:C.setDefaultComputeBoostType,value:_e(x)})]})]})]}),x.computeFlops?.pageUnlocked&&(0,I.jsxs)(R,{"aria-label":`compute autobuyers category`,children:[(0,I.jsx)(z,{children:`Compute Autobuyers`}),(0,I.jsx)(At,{"aria-label":`compute autobuyer tiles`,role:`group`,children:p.map(t=>{let n=(x.computeFlopsAutobuyers?.[t.id]??null)!==null;if(e===n)return null;let r=x.computeFlopsAutobuyersEnabled?.[t.id]??!0,i=`${t.name} (${t.outputLabel}) autobuyer`,a=se(t.id);return(0,I.jsxs)(jt,{$on:n&&r,"aria-label":`${t.name} · ${t.outputLabel} autobuyer`,children:[(0,I.jsx)(Mt,{$dimmed:!n,children:(0,I.jsx)(Tt,{tier:t})}),n?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(j,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,I.jsx)(Pt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>C.setComputeFlopsAutobuyerEnabled(t.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:r?`on`:`paused`})]}):(0,I.jsx)(Ft,{children:(0,I.jsx)(G,{current:he,display:`🔒 R${a}`,milestone:a,progressLabel:`${t.name} (${t.outputLabel}) autobuyer unlock milestone progress`,subject:`${t.name} (${t.outputLabel}) autobuyer`,unit:`Reboot`})})]},t.id)})})]})]}),hn=()=>(0,I.jsxs)(St,{"aria-label":`prestige firmware page`,children:[X&&(0,I.jsxs)(R,{"aria-label":`purge points category`,children:[(0,I.jsx)(z,{children:`Purge Points`}),[[x.prestigeSpeedBonusUnlocked?null:1,(0,I.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:{stats:[[`Base production`,`+10% per Purge`],[`Purchase`,`Permanent`]]},icon:`🚀`,name:`Speed bonus`,value:x.prestigeSpeedBonusUnlocked?`Production ×${tn(rt)}`:`Production ×1 → ×${tn(rt)}`,children:x.prestigeSpeedBonusUnlocked?(0,I.jsx)(K,{icon:`🚀`,name:`Speed bonus`}):(0,I.jsx)(q,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!tt,icon:`🔓`,label:`${k(1)} PP`,onClick:C.buyPrestigeSpeedBonus,points:E,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[L,(0,I.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:{stats:[[`Per level`,`+${gt} away`],[`Cap`,nn(86400)]],note:`Offline progress runs at ${P.speedMultiplier*100}% speed after ${P.fullSpeedThresholdSeconds/60} min.`},icon:`😴`,name:`Sleep mode`,value:L===null?`Time away: up to ${pt}`:`Time away: up to ${pt} → ${mt}`,children:L===null?(0,I.jsx)(K,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,I.jsx)(q,{ariaLabel:`Buy Sleep mode level ${F+1} for ${k(L)} Purge Points — +${gt} of time away`,color:`#a78bfa`,cost:L,disabled:E<L,icon:`⏫`,label:`${k(L)} PP`,onClick:C.buySleepModeCapUpgrade,points:E,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[N,(0,I.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:{stats:[[`Until 1 digit per PP`,`½ digits needed`],[`After that`,`×2 PP per digit`]],note:`Counts all powers of ten. Claim at 1 Googol Bytes.`},icon:`✦`,name:`Compression`,value:rn(M),children:(0,I.jsx)(q,{ariaLabel:`Buy Compression level ${M+1} for ${k(N)} Purge Points — ${M<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:N,disabled:!$e,icon:`⏫`,label:`${k(N)} PP`,onClick:C.buyPrestigeDoublePp,points:E,progressLabel:`Compression upgrade PP progress`})},`compression`)],...[[`scaleUp`,`Scale Up Tuning`,`↗`,Me,[[`Per upgrade`,`+0.5× per Scale Up`],[`Cap`,`×5`]]],[`overclock`,`Overclock Tuning`,`⚡`,Qe,[[`Per upgrade`,`+1% per Overclock level`],[`Cap`,`+20%`],[`Effect`,`Stronger Accelerate`]]]].map(([e,t,n,r,i])=>{let a=c(x,e),o=de(x,e),s=t=>e===`overclock`?`+${Math.round((r(t)-1)*100)}%`:`×${r(t)}`,l=o===null?s(a):`${s(a)} → ${s(a+1)}`;return[o,(0,I.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`${t} upgrade`,icon:n,name:t,value:l,details:{stats:i,note:`Does not apply in Challenges or Sprints.`},children:o===null?(0,I.jsx)(K,{icon:n,name:t,title:`${t} at its maximum`}):(0,I.jsx)(q,{ariaLabel:`Buy ${t} level ${a+1} for ${k(o)} Purge Points`,color:`#38bdf8`,cost:o,disabled:!Fe(x,e),icon:`⏫`,label:`${k(o)} PP`,onClick:()=>C.buyFactoryTuning(e),points:E,progressLabel:`${t} PP progress`})},e)]}),[B,(0,I.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:{stats:[[`Per level`,`1 Scale Up done`],[`Cap`,`10 Scale Ups`]],note:`Includes production bonuses. Applies after Purge, Restart, Overclock or Reboot. Not in Challenges or Sprints.`},icon:`⏩`,name:`Scale Up Head Start`,value:Lt?`${Lt} completed at start`:`Skip the first Scale Up`,children:B===null?(0,I.jsx)(K,{icon:`⏩`,name:`Scale Up Head Start`}):(0,I.jsx)(q,{ariaLabel:`Buy Scale Up Head Start level ${Lt+1} for ${k(B)} Purge Points`,color:w.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:B,disabled:!ve(x),icon:`⏩`,label:`${k(B)} PP`,onClick:C.buyScaleUpHeadStart,points:E,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[H,V>0&&(0,I.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:{stats:[[`Free first level`,`16 lifetime Purges`],[`Per level`,`+10 percentage points`,`Up to 100%`],[`Payday`,`Every shortest Purge interval`]],note:`Pays whole PP only, rounded down each interval. Manual, automatic and offline-assisted Purges count; Challenges and events do not.`},icon:`📈`,name:`Purge Dividend`,value:`${Vt(Math.max(1,V))}% · ${Ht}`,children:H===null?(0,I.jsx)(K,{icon:`📈`,name:`Purge Dividend`}):(0,I.jsx)(q,{ariaLabel:`Buy Purge Dividend ${Vt(zt)}% for ${k(H)} Purge Points`,color:`#22c55e`,cost:H,disabled:!je(x),icon:`🔓`,label:`${k(H)} PP`,onClick:C.buyPurgeDividend,points:E,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[x.autobuyerJumpStartUnlocked?null:20,(0,I.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`autobuyer jump start upgrade`,details:{stats:[[`First generator`,`No autobuyer wait`],[`Later buys`,`Normal interval`]],note:`Requires an active autobuyer, an untouched tier, and enough Bytes. Does not apply in Challenges or Sprints.`},icon:`⚡`,name:`Autobuyer Jump Start`,value:`Instant first autobuy`,children:x.autobuyerJumpStartUnlocked?(0,I.jsx)(K,{icon:`⚡`,name:`Autobuyer Jump Start`}):(0,I.jsx)(q,{ariaLabel:`Unlock Autobuyer Jump Start for 20 Purge Points`,color:w.mode===`dark`?`#fbbf24`:`#b45309`,cost:20,disabled:!We(x),icon:`🔓`,label:`20 PP`,onClick:C.buyAutobuyerJumpStart,points:E,progressLabel:`Autobuyer Jump Start PP progress`})},`jump-start`)],[x.cacheWarmUnlocked?null:20,(0,I.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:{stats:[[`Starts at level 1`,Ct.name],[`Purchase`,`Permanent`]],note:`Uses your highest unlocked Storage pool, even without disks. Applies after Purge, Scale Up, Overclock, challenge exit or Reboot, not inside Challenges.`},icon:`🔥`,name:`Cache Warm`,value:x.cacheWarmUnlocked?`Runs start with ${Ct.symbol} level 1 done`:`Start runs with ${Ct.symbol} level 1 done`,children:x.cacheWarmUnlocked?(0,I.jsx)(K,{icon:`🔥`,name:`Cache Warm`}):(0,I.jsx)(q,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!_t,icon:`🔓`,label:`${k(20)} PP`,onClick:C.buyCacheWarm,points:E,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[x.playtimeBonusUnlocked?null:100,(0,I.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:{stats:[[`Production`,`+1% per active hour`],[`Purchase`,`Permanent`]],note:`Offline, background and hidden-tab time do not count.`},icon:`⏱`,name:`Playtime bonus`,value:x.playtimeBonusUnlocked?`Production ×${tn(Ut)}`:`+1% production per hour played`,children:x.playtimeBonusUnlocked?(0,I.jsx)(K,{icon:`⏱`,name:`Playtime bonus`}):(0,I.jsx)(q,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!at,icon:`🔓`,label:`${k(100)} PP`,onClick:C.buyPlaytimeBonus,points:E,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(x.autoPurge!=null||f(x))&&(0,I.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:{stats:[[`Production`,`Continues past 1 Googol Bytes`],[`Unlock`,`Purchased Auto Purge ≤ 1s`]],note:`Purge manually whenever you want to claim PP.`},icon:`♾`,name:`Overflow mode`,value:f(x)?null:`Keep producing past 1 Googol Bytes`,children:f(x)?(0,I.jsx)(K,{icon:`♾`,name:`Overflow mode`}):(0,I.jsx)(Gt,{$color:w.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Upgrade Auto Purge to 1 s before achievement bonuses`,children:`♾ 🔒`})})]}),(0,I.jsxs)(R,{"aria-label":`purchasing category`,children:[(0,I.jsx)(z,{children:`Purchasing`}),(0,I.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:{stats:[[`Bytes`,`Buy up to the end of this level`,`Default`],[`Bits`,`Buy 1 unit at a time`,`Overrides Buy Max`]],note:`Autobuyers follow this mode without changing their interval. Set per device.`},icon:`🛒`,name:`Buy mode`,children:(0,I.jsx)(ht,{game:e})}),(sn||X)&&(0,I.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:{stats:[[`Per purchase`,`Max affordable levels`],[`Setting`,`Per device`]],note:`Factory buys full levels; finish any partial level separately. Unlock with Click fast, buy max.`},icon:`⏭`,name:`Buy max`,value:Be(x)?null:`Locked: earn the Click fast, buy max achievement`,children:Be(x)?(0,I.jsx)(ft,{game:e}):null})]})]}),gn=Q===`prestige`,_n=e=>({automation:()=>mn(!1),upgrades:()=>mn(!0),prestige:hn})[e]?.(),vn=m?qe(x):null,yn=(e,n=!1)=>{let r=Z.find(t=>t.id===e);if(!r)return null;let i=t=>{let n=h(Z,e,t);return n&&{...n,title:n.label}},a=Z.findIndex(t=>t.id===e),o={currentAttention:vn[e],previousAttention:be(vn,Z.slice(0,a).map(e=>e.id)),nextAttention:be(vn,Z.slice(a+1).map(e=>e.id)),previous:i(-1),next:i(1),onNavigate:n?void 0:$.navigateAdjacent,focusSource:!n&&$.keyboardLanding?.id===e?$.keyboardLanding.source:null,clearFocus:$.clearKeyboardLanding};return(0,I.jsx)(oe.Provider,{value:o,children:(0,I.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,I.jsx)(ge,{title:r.label,icon:r.icon,children:X&&(0,I.jsxs)(t,{"aria-label":`purge points display`,children:[`✦ `,k(E),` PP`]})}),_n(e),n&&(0,I.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,I.jsx)(ee,{enabled:u&&gn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,I.jsxs)(bt,{ref:$.ref,"data-swipe-views":$.enabled?!0:void 0,children:[m?(0,I.jsx)(ct,{swipe:$,renderPreview:e=>yn(e,!0),children:yn(Q)}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(ge,{title:`Firmware Upgrades`,children:X&&(0,I.jsxs)(t,{"aria-label":`purge points display`,children:[`✦ `,k(E),` PP`]})}),(0,I.jsx)(Oe,{label:`firmware view`,onChange:Ee,tabs:Z.map(e=>({...e,adornment:cn[e.id]&&(0,I.jsx)(xt,{"aria-label":cn[e.id]})})),value:Q}),(0,I.jsx)(ct,{swipe:$,renderPreview:e=>(0,I.jsxs)(I.Fragment,{children:[_n(e),(0,I.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:_n(Q)})]}),(0,I.jsx)(ce,{swipe:$,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,I.jsx)(dt,{def:De?pe.find(e=>e.id===De):null,onCancel:()=>A(null),onConfirm:()=>{C.enterChallenge(De),A(null)},state:x})]})})};export{Qt as KernelUpgrades,Jt as PERKS_TABS,sn as default};