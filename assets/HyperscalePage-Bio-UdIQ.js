import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$r as t,H as n,K as r,Kr as i,Ti as a,V as o,W as s,Z as c,bi as l,ha as u,oi as d,ya as f}from"./index-D2n1vvKz.js";import{KernelUpgrades as p}from"./PerksPage-Heuupx3H.js";var m=e(f(),1),h=a(),g=u.main`
  width: min(680px, calc(100% - 2rem));
  margin-inline: auto;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 1.25rem;
  display: grid;
  gap: .85rem;
`,_=u(s)`
  display: grid;
  justify-items: start;
  gap: .65rem;
  padding: 1rem;
  h2, p { margin: 0; }
  h2 { color: ${e=>e.theme.color.text}; font-size: 1.15rem; }
  p { color: ${e=>e.theme.color.textMuted}; line-height: 1.45; }
`,v=u(l)`
  min-block-size: 44px;
  min-inline-size: 44px;
`,y=e=>`${d(e)} ${e===1?`Kernel`:`Kernels`}`;function b({game:e,rebootIntroPending:a=!1,tabletSinglePage:s=!1}){let l=(0,m.useId)(),{state:u,actions:f}=e,b=u.eons?.balance??0,x=u.era?.count??0,S=t(u),C=S&&!a,w=n(`reboot`)>0,T=x>0||b>0,E=y(i(u)),{requestReset:D,dialog:O}=o([e.savesMeta?.activeSlotId,e.sandboxActive,x,C].join(`:`));return(0,h.jsx)(r,{enabled:s&&T,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,h.jsxs)(g,{children:[(0,h.jsx)(c,{title:`Hyperscale`,icon:`☁`,children:(0,h.jsxs)(`p`,{"aria-label":`Hyperscale balances`,children:[`Era `,d(x+1),` · `,y(b),` held`]})}),S&&(0,h.jsxs)(_,{"aria-label":`Reboot`,children:[(0,h.jsx)(`h2`,{children:`Reboot`}),(0,h.jsxs)(`p`,{id:l,children:[`Ready. Next Reboot awards `,E,`.`]}),(0,h.jsxs)(v,{type:`button`,variant:`prestige`,disabled:!C,"aria-describedby":l,"aria-label":C?w?`Reboot — open confirmation`:`Reboot`:`Reboot — introduction pending`,onClick:()=>{C&&D({key:`reboot`,title:`Reboot?`,icon:`⏻`,confirmLabel:`Reboot`,prestige:!0,rewardLabel:`Reboot reward`,gain:`+${E}`,lose:[`Unspent PP`,`Owned Flops`,`Compression`,`Factory tiers and resources`,`Live Foundry balances and disks`],loseExtra:[`Purge count`],keep:[`Foundry reprovisioning`,`Kernels and their upgrades`,`Hyperscalers`,`Achievements`,`Automation`],keepExtra:[`Overflow`,`System log`],run:f.eraAscend})},children:[`⏻ Reboot`,w?`…`:``]})]}),T?(0,h.jsx)(p,{game:e}):(0,h.jsxs)(_,{children:[(0,h.jsx)(`h2`,{children:`Hyperscalers`}),(0,h.jsx)(`p`,{children:`Spend Kernels from your first Reboot to buy Hyperscalers. They build your Factory’s Flops boost over time.`})]}),O]})})}export{b as default};