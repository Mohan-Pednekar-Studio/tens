import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$ as t,$n as n,Bi as r,Bn as i,Br as a,Ci as o,Dr as s,Er as c,Fi as l,Fn as u,Gr as d,Hn as f,I as p,Ii as m,In as ee,Ji as h,Jn as g,Jr as _,K as v,Kr as y,L as b,Ln as x,Lr as S,Mi as te,Mn as ne,Mr as re,Ni as ie,Nn as ae,Or as oe,Pi as se,Pn as ce,Q as le,R as ue,Rn as de,Si as C,W as w,Xn as fe,Yr as T,Z as pe,Zi as me,Zr as he,_a as ge,_i as _e,_n as ve,_r as ye,ai as E,ar as be,at as xe,bi as Se,br as Ce,ca as we,ci as Te,cn as Ee,cr as De,dr as Oe,ei as ke,en as Ae,et as je,fr as Me,ga as D,gi as Ne,gn as Pe,hn as Fe,ii as Ie,ir as Le,it as Re,jn as ze,jr as Be,k as O,kr as Ve,li as He,ln as Ue,ma as k,mn as We,mr as Ge,ni as Ke,nt as qe,or as A,pr as Je,q as j,qr as M,rr as Ye,rt as Xe,sr as Ze,ua as Qe,ui as $e,ur as et,va as tt,vi as N,vr as nt,xi as rt,xn as it,yr as at,z as ot,zi as st,zn as ct,zr as lt}from"./index-02f3hr52.js";import{t as P}from"./Switch-No-zfG8a.js";import{t as ut}from"./FactoryTab-CVRa3cwW.js";var F=o(),dt=({game:e})=>{if(!s(e.state))return null;let t=!!e.buyMaxMode;return(0,F.jsx)(P,{$on:t,"aria-label":`Buy max mode`,"aria-pressed":t,onClick:()=>e.setBuyMaxMode(!t),title:t?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},I=k.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,ft=k(N)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&D`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,pt=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],mt=({game:e})=>(0,F.jsx)(I,{role:`group`,"aria-label":`buy mode`,children:pt.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,F.jsx)(ft,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),ht=k.div`
  display: grid;
  gap: clamp(0.2rem, 1.2vw, 0.4rem);
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,gt=k(N)`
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

  ${e=>e.$selected&&D`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,_t=({value:e,onChange:t})=>(0,F.jsx)(ht,{role:`group`,"aria-label":`default boost preference`,children:Object.keys(l).map(n=>{let r=Ae[n],i=e===n;return(0,F.jsxs)(gt,{"aria-label":`set default boost to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Default boost: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:[(0,F.jsx)(`span`,{"aria-hidden":`true`,children:r.icon}),(0,F.jsx)(`span`,{children:r.label})]},`auto-${n}`)})}),vt=e(tt(),1),yt=k.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,bt=k.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,xt=k.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,L=k(w)`
  gap: 0.4rem;
`,R=k.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,St=k.div`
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
`,Ct=k.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(min(100%, ${e=>e.$narrow?`4.75rem`:`18.5rem`}), 1fr));
`,wt=({tier:e})=>(0,F.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,F.jsx)(C,{children:e.name}),(0,F.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),Tt=k.div`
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
`,Et=k.div`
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
`,Dt=k.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,Ot=k.div`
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
`,kt=k.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));

  @container game-pane (max-width: 28rem) {
    grid-template-columns: ${e=>e.$paired?`repeat(auto-fill, minmax(min(100%, 4rem), 1fr))`:`repeat(5, minmax(0, 1fr))`};
  }
`,At=k.div`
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
`,jt=k.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,Mt=k.span`
  display: flex;
  gap: 4px;
`,Nt=k.button`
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
`,Pt=k.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,Ft=k.div`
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
`,It=k.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  justify-content: flex-end;
  min-width: 0;

  & > span {
    margin-inline: 0;
  }
`,z=k.span`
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
`,B=k.span`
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
`,V=k.div`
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
`,Lt=k.span`
  font-weight: 600;
  min-width: 0;
`,Rt=k.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,zt=k.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,H=k.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,Bt=k.button`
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
`,Vt=k.div`
  grid-column: 1 / -1;
  justify-self: stretch;
  min-width: 0;
  margin: 0.3rem 0 0;
`,Ht=k.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,U=k.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,W=k(N)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-height: 44px;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,Ut=k.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,G=(e,t)=>Math.min(100,Math.round(e/t*100)),Wt=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=ge();return(0,F.jsxs)(Ht,{children:[(0,F.jsx)(Ut,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,F.jsxs)(F.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,F.jsx)(C,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},K=({name:e,icon:t,title:n})=>{let r=ge();return(0,F.jsxs)(Ut,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},q=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:o,icon:s,label:c,progressLabel:l})=>(0,F.jsxs)(W,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:o,type:`button`,$progress:G(r,n),$progressColor:t,children:[(0,F.jsx)(Se,{children:s}),(0,F.jsx)(rt,{children:c}),(0,F.jsx)(C,{role:`progressbar`,"aria-label":l,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),Gt=k(P)`
  height: 28px;

  &::after {
    top: 50%;
    transform: translateY(-50%);
  }
`,J=({ariaLabel:e,narrow:t=!1,bare:n=!1,inlineAction:r=!1,upgrades:i=!1,icon:a,name:o,label:s=o,owned:c,enabled:l=!0,onToggle:u,toggleLabel:d,statusTitle:f,title:p,subText:m,lockedBadge:ee,lockedAction:h,ownedBadge:g,ownedAction:_})=>{let v=`${o} ${l?`active`:`paused`}`,y=i||!r?c?_:h:null,b=i?null:u,x=(0,F.jsxs)(F.Fragment,{children:[c&&m&&(0,F.jsx)(z,{$wide:!t,children:m}),r&&y&&(0,F.jsx)(B,{$narrow:t,children:y}),c&&b&&(0,F.jsx)(Gt,{$on:l,"aria-label":d,"aria-pressed":l,onClick:b,title:`${l?`Pause`:`Resume`} ${d}`}),c&&!b&&g,i&&!c&&ee]});return(0,F.jsxs)(Tt,{$bare:n,$narrow:t,"aria-label":e,title:p,children:[(0,F.jsxs)(Ft,{$narrow:t,$wrap:r,children:[(0,F.jsxs)(Lt,{children:[c&&b&&!a&&(0,F.jsx)(C,{role:`img`,"aria-label":v,children:l?`active `:`paused `}),a&&(c&&b?(0,F.jsx)(zt,{$dimmed:!l,role:`img`,"aria-label":v,title:f,children:a}):(0,F.jsx)(Rt,{children:a})),s]}),r?(0,F.jsx)(It,{"data-automation-controls":!0,children:x}):x]}),!r&&y&&(0,F.jsx)(V,{$narrow:t,children:y})]})},Kt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Pause or resume owned automations`},{id:`upgrades`,icon:`⏫`,label:`Upgrades`,ariaLabel:`open upgrade controls`,title:`Unlock and upgrade automations`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],qt=k.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Jt=k.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Yt=k(N)`
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`;function Xt({game:e}){let{state:t,actions:n}=e,r=ge(),i=t.eons?.balance??0,o=({ariaLabel:e,cost:t,disabled:n,onClick:a,progressLabel:o})=>(0,F.jsx)(q,{ariaLabel:e,color:r.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:n,icon:`🏷️`,label:`${E(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:a,points:i,progressLabel:o}),s=e=>`${E(e*100)}%/s`,c=t.hyperscalerCount??0,l=y(t,`hyperscalerEfficiency`),u=he(t,`hyperscalerEfficiency`),f=m,p=e=>f+e*me,ee=d(`hyperscalerEfficiency`,l),g=y(t,`eonAmplifier`),_=he(t,`eonAmplifier`),v=d(`eonAmplifier`,g),b=!!t.eonsUpgrades?.autoHyperscalerUnlocked,x=t.eonsUpgrades?.autoHyperscalerEnabled??!0,te=T(c);return(0,F.jsxs)(L,{"aria-label":`kernels category`,children:[(0,F.jsx)(R,{children:`Kernel upgrades`}),(0,F.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:{stats:[[`Flops per second`,s(p(l)),`Per hyperscaler`]],note:`Hyperscalers survive Purge and Reboot. Their built-up boost resets on Purge, Scale Up or Overclock.`},icon:`☁`,name:`Hyperscaler`,value:`${c} owned · +${s(p(l))} each`,children:o({ariaLabel:`Buy hyperscaler for ${E(te)} Kernels`,cost:te,disabled:!a(t),onClick:n.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,F.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:{stats:[[`Per level`,s(me),`Flops per second`],[`Level`,`${l} / ${h.hyperscalerEfficiency.maxLevel}`]]},icon:`⚙`,name:`Hyperscaler efficiency`,value:u?`Level ${l} (max)`:`+${s(p(l))} → +${s(p(l+1))} each`,children:u?(0,F.jsx)(K,{icon:`⚙`,name:`Hyperscaler efficiency`}):o({ariaLabel:`Buy hyperscaler efficiency for ${E(ee)} Kernels`,cost:ee,disabled:!lt(t,`hyperscalerEfficiency`),onClick:()=>n.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,F.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:{stats:[[`Per level`,`×10`,`Kernels per Reboot`],[`Level`,`${g} / ${h.eonAmplifier.maxLevel}`]]},icon:`🔆`,name:`Kernel amplifier`,value:_?`${E(M(t))} Kernels per Reboot (max)`:`${E(M(t))} → ${E(M({...t,eonsUpgrades:{...t.eonsUpgrades,eonAmplifierLevel:g+1}}))} Kernels per Reboot`,children:_?(0,F.jsx)(K,{icon:`🔆`,name:`Kernel amplifier`}):o({ariaLabel:`Buy kernel amplifier for ${E(v)} Kernels`,cost:v,disabled:!lt(t,`eonAmplifier`),onClick:()=>n.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,F.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:{stats:[[`Auto-buy`,`When affordable`],[`Purchase`,`Permanent`]],note:`Pause to save Kernels for other upgrades.`},icon:`🤖`,name:`Auto Hyperscaler`,value:b?null:`Buys hyperscalers for you`,children:b?(0,F.jsx)(Gt,{$on:x,"aria-label":`Auto Hyperscaler`,"aria-pressed":x,onClick:()=>n.setAutoHyperscalerEnabled(!x),title:`${x?`Pause`:`Resume`} Auto Hyperscaler`}):o({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!S(t),onClick:n.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var Zt=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,Qt=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,$t=e=>String(Number(e.toFixed(2))),en=e=>`${Number((e/3600).toFixed(1))}h`,tn=e=>{let t=Ze(e+1);if(t>1)return`${E(Ze(e))} → ${E(t)} PP per digit`;let[n,r]=[A(e),A(e+1)];return`1 PP per ${E(n)} → ${E(r)} digit${r===1?``:`s`}`},Y=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=j(e??n,{title:n});return(0,F.jsxs)(St,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,F.jsxs)(H,{children:[(0,F.jsx)(Lt,{children:(0,F.jsxs)(Bt,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,F.jsx)(Rt,{children:t}),n]})}),r&&(0,F.jsx)(U,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,F.jsxs)(nn,{"aria-label":`${n} description`,children:[r&&(0,F.jsx)(X,{children:r}),(0,F.jsx)(O,{...i})]}):(0,F.jsx)(Vt,{"aria-label":`${n} description`,children:(0,F.jsx)(O,{...i})}))]})},nn=k.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,X=k.p`
  font-weight: 600;
  margin: 0;
`,rn=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],an=({game:e,ref:a,onTabChange:o,tabletSinglePage:l=!1,fullScreens:d=!1})=>{let{state:m,actions:h}=e,y=ge(),{purge:S}=m,w=S.points??0,T=S.count??0,me=m.era?.count??0,he=T===0,Se=re(m),[Ae,D]=(0,vt.useState)(`automation`),[O,k]=(0,vt.useState)(null),A=ke(m),j=m.prestigeDoublePpLevel??0,M=be(j),Ze=!he&&w>=M,tt=!m.prestigeSpeedBonusUnlocked&&w>=1,rt=De(T,!0),lt=!m.playtimeBonusUnlocked&&w>=100,P=Je(m),I=Ge(P),ft=en(n(m)),pt=en(n({...m,sleepModeCapLevel:P+1})),ht=en(we),gt=!m.cacheWarmUnlocked&&w>=20,St=f(m),It=Oe(m),z=et(m),B=S.dividend?.level??0,V=He(S.dividend),Rt=V===null?B:B+1,{amount:zt,interval:H}=$e(S.dividend,Math.max(1,B)),Bt=e=>Math.round(e*100/10),Vt=A?`Paused in Challenge`:H>0?`+${E(Te(zt))} PP every ${H<60?`${E(H)}s`:it(H)}`:`Complete a timed Purge`,Ht=Le({...m,playtimeBonusUnlocked:!0}),U=r.some(e=>!!m.intro?.[e.autoFlagField]),W=m.computeAutoChargeEnabled??!0,G=m.intro?.computeAutoBoostEnabled??!0,Gt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},Xt=Gt(rn,e=>e.owned(m)),nn=Gt(Qe,e=>(m.autobuyers?.[e.id]??null)!==null||!!m.tierTickspeedAutobuyer?.[e.id]),X=T>=1||me>=1,an=s(m),Z=[...Kt.filter(e=>e.id===`automation`?X||U:e.id===`upgrades`?X:X||an)],Q=Z.some(e=>e.id===Ae)?Ae:Z[0]?.id;(0,vt.useEffect)(()=>(o?.(Q),()=>o?.(null)),[o,Q]);let $=b(Z,Q,D,{inner:!0,dark:y.mode===`dark`});(0,vt.useImperativeHandle)(a,()=>({cycleTab(){Z.length<2||D(e=>{let t=Z.findIndex(t=>t.id===e);return Z[(Math.max(t,0)+1)%Z.length].id})}}));let on={upgrades:Xe(m)&&`automation upgrade available`,prestige:Re(m)&&`prestige perk available`},sn=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,F.jsx)(q,{ariaLabel:n,color:`#34d399`,cost:t,disabled:Se||w<t,icon:`⏫`,label:r??`${E(t)} PP`,onClick:i,points:w,progressLabel:a,title:o}),cn=e=>oe(m,e.id)?(0,F.jsxs)(N,{"aria-label":`Start challenge ${Ee(e)} to unlock ${e.target} speed upgrades${A?` (disabled: another challenge is active)`:``}`,disabled:!!A,onClick:()=>k(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,F.jsxs)(N,{"aria-label":`Challenge ${e.id} ${Ue(e).toLowerCase()}`,disabled:!0,title:Ue(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),ln=(e,t)=>{let n=Ke(e,t);return n&&!Ie(m,n.id)?n:null},un=Qe.every(e=>(m.autobuyers[e.id]??null)!==null&&!!m.tierTickspeedAutobuyer?.[e.id]),dn=()=>{let e=ze(m),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:{stats:[[`Trigger`,`Reach the selected PP`],[`Needs`,`Overflow`]],note:`Manual Purge still works.`}},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:ie,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:{stats:[[`Trigger`,`Selected time since last Purge`],[`Also needs`,`1 Googol Bytes`]]}},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:te,label:e=>e===0?`Off`:`×${e}`,details:{stats:[[`Trigger`,`Selected multiple of best PP`],[`Needs`,`Overflow`]],note:`Only Purges since the last Reboot count toward the record.`}}];return(0,F.jsx)(F.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,F.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,F.jsxs)(qt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,F.jsx)(Yt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>h.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,F.jsx)(Jt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,F.jsx)(Yt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>h.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},fn=(e=!1)=>(0,F.jsxs)(xt,{"aria-label":e?`upgrades firmware page`:`automation firmware page`,children:[X&&(0,F.jsxs)(L,{"aria-label":`global automation category`,children:[(0,F.jsx)(R,{children:`Global Automation`}),(0,F.jsx)(Ct,{children:Xt.filter(t=>e||t.owned(m)).map(t=>{let n=t.owned(m),r=t.enabled(m),a=c(m,t.key),o=m.automationIntervalLevels?.[t.key]??0,s=o>=de(t.key),l=i(t.key,o),u=Ke(`global`,t.key),d=u&&!Ie(m,u.id)?u:null;return(0,F.jsx)(J,{ariaLabel:`${t.name.toLowerCase()} row`,enabled:r,icon:t.icon,inlineAction:!0,upgrades:e,label:t.name.replace(/^Auto /,``),lockedBadge:(0,F.jsx)(Wt,{current:T,milestone:fe(t.key),progressLabel:`${t.name} unlock milestone progress`,subject:t.name,unit:`Purge`}),name:t.name,onToggle:()=>h[t.setEnabled](!r),owned:n,ownedAction:a?d?cn(d):sn({maxed:s,cost:l,ariaLabel:`Upgrade ${t.name} speed to level ${o+1} for ${E(l)} Purge Points — interval ×0.9`,onClick:()=>h.buyAutomationIntervalUpgrade(t.key),progressLabel:`${t.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:t.statusTitle?.(r),subText:n?Qt(ct(m,t.key)*1e3):null,title:a&&s?`${t.name}: every ${Zt(ct(m,t.key)*1e3)} (max)`:void 0,toggleLabel:`${t.name} automation`},t.key)})}),!e&&m.autoPurge!=null&&dn()]}),X&&(0,F.jsxs)(L,{"aria-label":`tier autobuyers category`,children:[(0,F.jsx)(R,{children:`Tier Autobuyers`}),!e&&un?(0,F.jsx)(kt,{$paired:!0,"aria-label":`tier autobuyer tiles`,role:`group`,children:Qe.map((e,t)=>{let n=m.autobuyersEnabled?.[e.id]??!0,r=m.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,F.jsxs)(At,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer controls`,children:[(0,F.jsx)(jt,{$color:y.tierAccents[t%y.tierAccents.length],children:(0,F.jsx)(wt,{tier:e})}),(0,F.jsxs)(Mt,{children:[(0,F.jsx)(C,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,F.jsx)(Nt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>h.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,F.jsx)(C,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,F.jsx)(Nt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>h.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,F.jsxs)(Dt,{children:[(0,F.jsxs)(Ot,{"aria-hidden":`true`,children:[(0,F.jsx)(`span`,{children:`Tier`}),(0,F.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,F.jsx)(`span`,{children:`🤖 Buy`})]}),nn.map((t,n)=>{let r=(m.autobuyers[t.id]??null)!==null,i=m.autobuyersEnabled?.[t.id]??!0,a=x(t.id),o=m.autobuyerIntervalLevels?.[t.id]??0,s=o>=ee(t.id),c=o>=ae(t.id),l=r?ne(m,t.id):1,d=u(o,t.id),f=m.tierTickspeedAutobuyer?.[t.id]??!1,p=m.tierTickspeedAutobuyerEnabled?.[t.id]??!0,g=m.tierTickspeedIntervalLevels?.[t.id]??0,_=g>=nt(),v=Ce(g,t.id),b=ln(`tierTickspeed`,t.id),S=ln(`tierAutobuyer`,t.id);return!e&&!f&&!r?null:(0,F.jsxs)(Et,{$accent:y.tierAccents[n%y.tierAccents.length],"aria-label":`${t.name} automation`,children:[(0,F.jsx)(wt,{tier:t}),e||f?(0,F.jsx)(J,{upgrades:e,ariaLabel:`${t.name} tickspeed autobuyer`,enabled:p,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,F.jsx)(Wt,{current:T,milestone:ye(t.id),progressLabel:`${t.name} tickspeed autobuyer milestone progress`,subject:`${t.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${t.name}'s tickspeed autobuyer`,onToggle:()=>h.setTierTickspeedAutobuyerEnabled(t.id,!p),owned:f,ownedAction:b?cn(b):sn({maxed:_,cost:v,ariaLabel:`Upgrade ${t.name}'s tickspeed autobuyer speed to level ${g+1} for ${E(v)} Purge Points — interval ×0.9`,onClick:()=>h.buyTierTickspeedIntervalUpgrade(t.id),progressLabel:`${t.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:f?Qt(at(m,t.id)*1e3):null,title:f&&_?`${t.name} tickspeed autobuyer: every ${Zt(at(m,t.id)*1e3)} (max)`:void 0,toggleLabel:`${t.name}'s tickspeed autobuyer`}):(0,F.jsx)(`span`,{}),e||r?(0,F.jsx)(J,{upgrades:e,ariaLabel:`${t.name} autobuyer`,enabled:i,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,F.jsx)(Wt,{current:T,milestone:a,progressLabel:`${t.name} autobuyer unlock milestone progress`,subject:`${t.name}'s autobuyer`,unit:`Purge`}),name:`${t.name}'s autobuyer`,onToggle:()=>h.setAutobuyerEnabled(t.id,!i),owned:r,ownedAction:S?cn(S):sn({maxed:s,cost:d,ariaLabel:c?`Upgrade ${t.name}'s autobuyer to level ${o+1} for ${E(d)} Purge Points — doubles levels bought per attempt to up to ${l*2}`:`Upgrade ${t.name}'s autobuyer speed to level ${o+1} for ${E(d)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>h.buyAutobuyerIntervalUpgrade(t.id),progressLabel:`${t.name} autobuyer speed PP progress`,title:c?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:r?Qt(ce(m,t.id)*1e3)+(l>1?` · ×${l}`:``):null,title:r&&s?`${t.name} autobuyer: every ${Zt(ce(m,t.id)*1e3)} · ${l}/buy (max)`:void 0,toggleLabel:`${t.name}'s autobuyer`}):(0,F.jsx)(`span`,{})]},t.id)})]})]}),!e&&(U||Ve(m))&&(0,F.jsxs)(L,{"aria-label":`power automation category`,children:[(0,F.jsx)(R,{children:U?`Power Automation`:`Power`}),(0,F.jsxs)(Ct,{children:[U&&(0,F.jsx)(J,{ariaLabel:`auto-charge row`,enabled:W,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>h.setComputeAutoChargeEnabled(!W),owned:!0,statusTitle:W?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),U&&(0,F.jsx)(J,{ariaLabel:`auto boost row`,enabled:G,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>h.setComputeAutoBoostEnabled(!G),owned:!0,statusTitle:G?`If no Boost is running at login, use the default preset from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,F.jsxs)(Tt,{"aria-label":`default boost`,$fullWidth:!0,children:[(0,F.jsx)(Ft,{children:(0,F.jsx)(Lt,{children:`Default Boost`})}),(0,F.jsx)(_t,{onChange:h.setDefaultComputeBoostType,value:g(m)})]})]})]}),m.computeFlops?.pageUnlocked&&(0,F.jsxs)(L,{"aria-label":`compute autobuyers category`,children:[(0,F.jsx)(R,{children:`Compute Autobuyers`}),(0,F.jsx)(kt,{"aria-label":`compute autobuyer tiles`,role:`group`,children:st.map(t=>{let n=(m.computeFlopsAutobuyers?.[t.id]??null)!==null;if(e===n)return null;let r=m.computeFlopsAutobuyersEnabled?.[t.id]??!0,i=`${t.name} (${t.outputLabel}) autobuyer`,a=_(t.id);return(0,F.jsxs)(At,{$on:n&&r,"aria-label":`${t.name} · ${t.outputLabel} autobuyer`,children:[(0,F.jsx)(jt,{$dimmed:!n,children:(0,F.jsx)(wt,{tier:t})}),n?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(C,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,F.jsx)(Nt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>h.setComputeFlopsAutobuyerEnabled(t.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:r?`on`:`paused`})]}):(0,F.jsx)(Pt,{children:(0,F.jsx)(Wt,{current:me,display:`🔒 R${a}`,milestone:a,progressLabel:`${t.name} (${t.outputLabel}) autobuyer unlock milestone progress`,subject:`${t.name} (${t.outputLabel}) autobuyer`,unit:`Reboot`})})]},t.id)})})]})]}),pn=()=>(0,F.jsxs)(xt,{"aria-label":`prestige firmware page`,children:[X&&(0,F.jsxs)(L,{"aria-label":`purge points category`,children:[(0,F.jsx)(R,{children:`Purge Points`}),[[m.prestigeSpeedBonusUnlocked?null:1,(0,F.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:{stats:[[`Base production`,`+10% per Purge`],[`Purchase`,`Permanent`]]},icon:`🚀`,name:`Speed bonus`,value:m.prestigeSpeedBonusUnlocked?`Production ×${$t(rt)}`:`Production ×1 → ×${$t(rt)}`,children:m.prestigeSpeedBonusUnlocked?(0,F.jsx)(K,{icon:`🚀`,name:`Speed bonus`}):(0,F.jsx)(q,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!tt,icon:`🔓`,label:`${E(1)} PP`,onClick:h.buyPrestigeSpeedBonus,points:w,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[I,(0,F.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:{stats:[[`Per level`,`+${ht} away`],[`Cap`,en(86400)]],note:`Offline progress runs at 50% speed after 10 min.`},icon:`😴`,name:`Sleep mode`,value:I===null?`Time away: up to ${ft}`:`Time away: up to ${ft} → ${pt}`,children:I===null?(0,F.jsx)(K,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,F.jsx)(q,{ariaLabel:`Buy Sleep mode level ${P+1} for ${E(I)} Purge Points — +${ht} of time away`,color:`#a78bfa`,cost:I,disabled:w<I,icon:`⏫`,label:`${E(I)} PP`,onClick:h.buySleepModeCapUpgrade,points:w,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[M,(0,F.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:{stats:[[`Until 1 digit per PP`,`½ digits needed`],[`After that`,`×2 PP per digit`]],note:`Counts all powers of ten. Claim at 1 Googol Bytes.`},icon:`✦`,name:`Compression`,value:tn(j),children:(0,F.jsx)(q,{ariaLabel:`Buy Compression level ${j+1} for ${E(M)} Purge Points — ${j<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:M,disabled:!Ze,icon:`⏫`,label:`${E(M)} PP`,onClick:h.buyPrestigeDoublePp,points:w,progressLabel:`Compression upgrade PP progress`})},`compression`)],...[[`scaleUp`,`Scale Up Tuning`,`↗`,Me,[[`Per upgrade`,`+0.5× per Scale Up`],[`Cap`,`×5`]]],[`overclock`,`Overclock Tuning`,`⚡`,Ye,[[`Per upgrade`,`+1% per Overclock level`],[`Cap`,`+20%`],[`Effect`,`Stronger Accelerate`]]]].map(([e,t,n,r,i])=>{let a=_e(m,e),o=Ne(m,e),s=t=>e===`overclock`?`+${Math.round((r(t)-1)*100)}%`:`×${r(t)}`,c=o===null?s(a):`${s(a)} → ${s(a+1)}`;return[o,(0,F.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`${t} upgrade`,icon:n,name:t,value:c,details:{stats:i,note:`Does not apply in Challenges or Sprints.`},children:o===null?(0,F.jsx)(K,{icon:n,name:t,title:`${t} at its maximum`}):(0,F.jsx)(q,{ariaLabel:`Buy ${t} level ${a+1} for ${E(o)} Purge Points`,color:`#38bdf8`,cost:o,disabled:!Fe(m,e),icon:`⏫`,label:`${E(o)} PP`,onClick:()=>h.buyFactoryTuning(e),points:w,progressLabel:`${t} PP progress`})},e)]}),[z,(0,F.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:{stats:[[`Per level`,`1 Scale Up done`],[`Cap`,`10 Scale Ups`]],note:`Includes production bonuses. Applies after Purge, Restart, Overclock or Reboot. Not in Challenges or Sprints.`},icon:`⏩`,name:`Scale Up Head Start`,value:It?`${It} completed at start`:`Skip the first Scale Up`,children:z===null?(0,F.jsx)(K,{icon:`⏩`,name:`Scale Up Head Start`}):(0,F.jsx)(q,{ariaLabel:`Buy Scale Up Head Start level ${It+1} for ${E(z)} Purge Points`,color:y.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:z,disabled:!ve(m),icon:`⏩`,label:`${E(z)} PP`,onClick:h.buyScaleUpHeadStart,points:w,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[V,B>0&&(0,F.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:{stats:[[`Free first level`,`16 lifetime Purges`],[`Per level`,`+10 percentage points`,`Up to 100%`],[`Payday`,`Every shortest Purge interval`]],note:`Pays whole PP only, rounded down each interval. Manual, automatic and offline-assisted Purges count; Challenges and events do not.`},icon:`📈`,name:`Purge Dividend`,value:`${Bt(Math.max(1,B))}% · ${Vt}`,children:V===null?(0,F.jsx)(K,{icon:`📈`,name:`Purge Dividend`}):(0,F.jsx)(q,{ariaLabel:`Buy Purge Dividend ${Bt(Rt)}% for ${E(V)} Purge Points`,color:`#22c55e`,cost:V,disabled:!Pe(m),icon:`🔓`,label:`${E(V)} PP`,onClick:h.buyPurgeDividend,points:w,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[m.autobuyerJumpStartUnlocked?null:20,(0,F.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`autobuyer jump start upgrade`,details:{stats:[[`First generator`,`No autobuyer wait`],[`Later buys`,`Normal interval`]],note:`Requires an active autobuyer, an untouched tier, and enough Bytes. Does not apply in Challenges or Sprints.`},icon:`⚡`,name:`Autobuyer Jump Start`,value:`Instant first autobuy`,children:m.autobuyerJumpStartUnlocked?(0,F.jsx)(K,{icon:`⚡`,name:`Autobuyer Jump Start`}):(0,F.jsx)(q,{ariaLabel:`Unlock Autobuyer Jump Start for 20 Purge Points`,color:y.mode===`dark`?`#fbbf24`:`#b45309`,cost:20,disabled:!We(m),icon:`🔓`,label:`20 PP`,onClick:h.buyAutobuyerJumpStart,points:w,progressLabel:`Autobuyer Jump Start PP progress`})},`jump-start`)],[m.cacheWarmUnlocked?null:20,(0,F.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:{stats:[[`Starts at level 1`,St.name],[`Purchase`,`Permanent`]],note:`Uses your highest unlocked Storage pool, even without disks. Applies after Purge, Scale Up, Overclock, challenge exit or Reboot, not inside Challenges.`},icon:`🔥`,name:`Cache Warm`,value:m.cacheWarmUnlocked?`Runs start with ${St.symbol} level 1 done`:`Start runs with ${St.symbol} level 1 done`,children:m.cacheWarmUnlocked?(0,F.jsx)(K,{icon:`🔥`,name:`Cache Warm`}):(0,F.jsx)(q,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!gt,icon:`🔓`,label:`${E(20)} PP`,onClick:h.buyCacheWarm,points:w,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[m.playtimeBonusUnlocked?null:100,(0,F.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:{stats:[[`Production`,`+1% per active hour`],[`Purchase`,`Permanent`]],note:`Offline, background and hidden-tab time do not count.`},icon:`⏱`,name:`Playtime bonus`,value:m.playtimeBonusUnlocked?`Production ×${$t(Ht)}`:`+1% production per hour played`,children:m.playtimeBonusUnlocked?(0,F.jsx)(K,{icon:`⏱`,name:`Playtime bonus`}):(0,F.jsx)(q,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!lt,icon:`🔓`,label:`${E(100)} PP`,onClick:h.buyPlaytimeBonus,points:w,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(m.autoPurge!=null||Be(m))&&(0,F.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:{stats:[[`Production`,`Continues past 1 Googol Bytes`],[`Unlock`,`Auto Purge ≤ 1s`]],note:`Purge manually whenever you want to claim PP.`},icon:`♾`,name:`Overflow mode`,value:Be(m)?null:`Keep producing past 1 Googol Bytes`,children:Be(m)?(0,F.jsx)(K,{icon:`♾`,name:`Overflow mode`}):(0,F.jsx)(Ut,{$color:y.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,F.jsxs)(L,{"aria-label":`purchasing category`,children:[(0,F.jsx)(R,{children:`Purchasing`}),(0,F.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:{stats:[[`Bytes`,`Buy up to the end of this level`,`Default`],[`Bits`,`Buy 1 unit at a time`,`Overrides Buy Max`]],note:`Autobuyers follow this mode without changing their interval. Set per device.`},icon:`🛒`,name:`Buy mode`,children:(0,F.jsx)(mt,{game:e})}),(an||X)&&(0,F.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:{stats:[[`Per purchase`,`Max affordable levels`],[`Setting`,`Per device`]],note:`Factory buys full levels; finish any partial level separately. Unlock with Click fast, buy max.`},icon:`⏭`,name:`Buy max`,value:s(m)?null:`Locked: earn the Click fast, buy max achievement`,children:s(m)?(0,F.jsx)(dt,{game:e}):null})]})]}),mn=Q===`prestige`,hn=e=>({automation:()=>fn(!1),upgrades:()=>fn(!0),prestige:pn})[e]?.(),gn=d?qe(m):null,_n=(e,n=!1)=>{let r=Z.find(t=>t.id===e);if(!r)return null;let i=t=>{let n=p(Z,e,t);return n&&{...n,title:n.label}},a=Z.findIndex(t=>t.id===e),o={currentAttention:gn[e],previousAttention:xe(gn,Z.slice(0,a).map(e=>e.id)),nextAttention:xe(gn,Z.slice(a+1).map(e=>e.id)),previous:i(-1),next:i(1),onNavigate:n?void 0:$.navigateAdjacent,focusSource:!n&&$.keyboardLanding?.id===e?$.keyboardLanding.source:null,clearFocus:$.clearKeyboardLanding};return(0,F.jsx)(le.Provider,{value:o,children:(0,F.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,F.jsx)(pe,{title:r.label,icon:r.icon,children:X&&(0,F.jsxs)(t,{"aria-label":`purge points display`,children:[`✦ `,E(w),` PP`]})}),hn(e),n&&(0,F.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,F.jsx)(v,{enabled:l&&mn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,F.jsxs)(yt,{ref:$.ref,"data-swipe-views":$.enabled?!0:void 0,children:[d?(0,F.jsx)(ot,{swipe:$,renderPreview:e=>_n(e,!0),children:_n(Q)}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(pe,{title:`Firmware Upgrades`,children:X&&(0,F.jsxs)(t,{"aria-label":`purge points display`,children:[`✦ `,E(w),` PP`]})}),(0,F.jsx)(je,{label:`firmware view`,onChange:D,tabs:Z.map(e=>({...e,adornment:on[e.id]&&(0,F.jsx)(bt,{"aria-label":on[e.id]})})),value:Q}),(0,F.jsx)(ot,{swipe:$,renderPreview:e=>(0,F.jsxs)(F.Fragment,{children:[hn(e),(0,F.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:hn(Q)})]}),(0,F.jsx)(ue,{swipe:$,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,F.jsx)(ut,{def:O?se.find(e=>e.id===O):null,onCancel:()=>k(null),onConfirm:()=>{h.enterChallenge(O),k(null)},state:m})]})})};export{Xt as KernelUpgrades,Kt as PERKS_TABS,an as default};