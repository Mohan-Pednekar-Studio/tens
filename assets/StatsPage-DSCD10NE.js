import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$n as t,$t as n,Ar as r,Bi as i,Br as a,Cr as o,Kn as s,Nr as c,Qn as l,Sr as u,Ti as d,Un as f,Ur as p,W as m,Z as h,Zn as g,_a as _,bi as v,bn as ee,cr as te,da as y,er as ne,fi as b,gi as x,ha as S,hi as re,ii as ie,ki as ae,kn as oe,mi as C,mr as w,oi as T,pi as E,ra as se,rr as ce,si as le,sr as ue,ta as D,wn as de,xn as O,xr as fe,ya as pe}from"./index-D2n1vvKz.js";var k=e(pe(),1),A=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,j=e=>T(Math.floor(A(e))),M=(e,t)=>t>0?Math.min(1,A(e)/t):0,N=e=>`+${T(Math.round((A(e)-1)*1e3)/10)}%`,P=e=>x(e)?e<59.95&&e>0?`${e<.05?`<0.1`:Math.round(e*10)/10}s`:O(Math.round(e)):`—`,F=e=>`×${T(Math.round(A(e)*100)/100)}`,I=e=>g(e),L=e=>{let t=ue(A(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),n=ce(e),r=de(e),i=s(e);return{purge:t,playtime:n,stars:r,streak:i,total:t*n*r*i}},me=()=>ae.filter(e=>!e.platformDependent),he=e=>({reached:y.filter(t=>A(e.owned?.[t.id])>0||A(e.purchased?.[t.id])>0),completedLevels:y.reduce((t,n)=>t+Math.max(0,A(e.purchaseLevels?.[n.id]??1)-1),0)}),R=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=A(e?.attempts)})}),{wins:t,attempts:n}},ge=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:O(e.activePlaySeconds)},I(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:j(I(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:j(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:j(oe(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:F(L(e).total)}],_e=e=>{let n=I(e),s=A(e.era?.count),u=e.achievements?.counters??{},d=!!e.intro?.mainGameUnlocked,m=[];if(m.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:O(e.activePlaySeconds)},...n>0?[{id:`cycle`,label:`This Purge`,value:O(e.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:O(l(e))},...e.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:O(e.challenges.activeSeconds)}]:[]]}),d){let{reached:t,completedLevels:n}=he(e),r=A(e.resources?.[se]),i=t[t.length-1],a=ne(e),o=te(r,ie(e));m.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:le(r)},{id:`googol`,label:e.challenges?.active?`To goal`:`To Googol`,value:`${T(o)}%`,progress:o/100},{id:`tiers`,label:`Tiers reached`,value:`${t.length}/${y.length}`,progress:M(t.length,y.length)},{id:`highestTier`,label:`Top tier`,value:i?i.name:`—`},{id:`levels`,label:`Levels completed`,value:j(n)},...e.globalTickspeedMultiplier!==null&&e.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${j(e.globalTickspeedMultiplier)}`}]:[],...A(e.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:j(e.scaleUpCount)}]:[],...a===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${j(a)}`}]]})}let h=c(e)?fe(e):0;if(m.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:j(u.pings)},{id:`capacity`,label:`Capacity`,value:ee(A(e.intro?.capacity),t(A(e.intro?.capacity),!!e.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${h}/${w()}`,progress:M(h,w())},{id:`flushed`,label:`Pools flushed`,value:`${f(e)}/${w()}`,progress:M(f(e),w())},{id:`reformats`,label:`Reformats`,value:j(u.reformats)}]}),n>0){let t=e.prestigeMuseum?.history?.[0];m.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:j(n)},{id:`points`,label:`Purge Points`,value:`${j(e.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${j(e.purge?.highestAward)} PP`},...t?[{id:`last`,label:`Last award`,value:`${j(t.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${j(e.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:r(e)?`On`:`Locked`},...A(u.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:j(u.handsFreePurges)}]:[]]})}let g=re(e);if(g.length>0&&m.push({id:`recentPrestiges`,name:`Recent Prestiges`,icon:`⏱️`,tone:`warn`,collapsedByDefault:!0,note:g.some(e=>e?.kind===`reboot`)?`Purge: game time. Reboot: active play.`:`Game time`,stats:g.map((e,t)=>({id:`prestige-${t}`,label:`${e?.kind===`reboot`?`Reboot`:`Purge`}${e?.number>0?` #${j(e.number)}`:``}`,value:x(e?.seconds)?O(e.seconds):`Not recorded`,wide:!0}))}),e.computeFlops?.pageUnlocked){let t=i.reduce((t,n)=>t+A(e.computeFlops?.owned?.[n.id]),0),n=i.filter(t=>A(e.computeFlops?.owned?.[t.id])>0).length;m.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:a(p(e))},{id:`units`,label:`Units owned`,value:j(t)},{id:`tiers`,label:`Tiers owned`,value:`${n}/${i.length}`,progress:M(n,i.length)}]})}if(s>0&&m.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:j(s)},{id:`kernels`,label:`Kernels`,value:j(e.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:j(Math.max(A(u.kernelsEarned),A(e.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:j(e.hyperscalerCount)}]}),n>0){let t=[...D].filter(t=>e.challenges?.completed?.[t]).length,n=R(e);m.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${t}/${D.size}`,progress:M(t,D.size)},{id:`entered`,label:`Runs started`,value:j(e.challenges?.enteredCount)},{id:`dailyWins`,label:`Sprint wins`,value:j(n.wins)},{id:`dailyStreak`,label:`Sprint streak`,value:j(e.daily?.streak)},{id:`dailyAttempts`,label:`Sprint attempts`,value:j(n.attempts)}]})}let _=me(),v=_.filter(t=>o(e,t.id)).length,b=L(e);return m.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${v}/${_.length}`,progress:M(v,_.length)},{id:`stars`,label:`Star bonus`,value:N(b.stars)},...e.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:F(b.purge)}]:[],...e.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:N(b.playtime)}]:[],...b.streak>1?[{id:`trialStreak`,label:`Sprint bonus`,value:N(b.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:F(b.total),wide:!0}]}),m},z={restage:{name:`Restage`,icon:`🧬`,parent:`Scale Up`,grandparent:`Overclock`},scaleUp:{name:`Scale Up`,icon:`📈`,parent:`Overclock`,grandparent:`Purge`},overclock:{name:`Overclock`,icon:`⏩`,parent:`Purge`,grandparent:null}},B=e=>e===null?{text:`—`,trend:`none`}:{text:F(e),trend:e>=1.005?`faster`:e<.995?`slower`:`same`},V=(e,t)=>t>0?`${e} #${j(t)}`:e,ve={"Scale Up":`scale up section`,Overclock:`overclock section`,Purge:`prestige section`},ye=(e,t)=>{let[n,r]=[e,t].map(e=>new Map(e?.runs??[])),i=new Map(E(e,t).runs.map(e=>[e.number,e.ratio]));return[...new Set([...n.keys(),...r.keys()])].sort((e,t)=>e-t).map(e=>({number:e,time:P(n.get(e)),earlier:P(r.get(e)),improvement:B(i.get(e)??null)}))},be=e=>{let t=e.era?.resetTrends;if(!t)return[];let r=t=>u(e,n[ve[t]]);return b.filter(e=>t.groups[e].length>0&&r(z[e].parent)).map(e=>{let n=z[e],i=t.groups[e],a=i.map((t,a)=>({id:`${e}-${a}`,label:V(n.parent,t.number),shortLabel:t.number>0?`#${j(t.number)}`:`—`,within:[n.grandparent&&t.within>0&&r(n.grandparent)?V(n.grandparent,t.within):null,t.endedEarly?`ended early`:null].filter(Boolean).join(`, `)||null,count:j(t.count),averageSeconds:C(t),average:P(C(t)),improvement:B(i[a+1]?E(t,i[a+1]).ratio:null)})),o=E(i[0],i[1]);return{kind:e,...n,groups:a,latest:{average:P(o.average??C(i[0])),earlierAverage:P(o.earlierAverage??C(i[1])),matched:o.runs.length,improvement:B(o.ratio),series:[i[0],i[1]].map(e=>(e?.runs??[]).filter(([,e])=>e!==null)),runs:ye(i[0],i[1])}}})},H=d(),xe=S.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(${e=>e.$count}, minmax(0, 1fr));
`,Se=S(v)`
  align-items: center;
  display: flex;
  flex-direction: column;
  font-size: clamp(0.8rem, 3.5vw, 0.9rem);
  gap: 0.15rem;
  line-height: 1.2;
  min-height: 2.75rem;
  min-width: 0;
  padding: 0.3rem 0.15rem;
  white-space: normal;
  width: 100%;

  ${e=>e.$selected&&_`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,Ce=S.div`
  align-items: start;
  display: grid;
  gap: 0.55rem;

  @container stats (min-width: 38rem) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
`,U=S.div`
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: grid;
  gap: 0.5rem;
  min-width: 0;
  padding: 0.6rem;
`,we=S.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr)) auto;
  margin: 0;

  div { min-width: 0; }

  dt {
    align-items: center;
    color: ${e=>e.theme.color.textMuted};
    display: flex;
    font-size: 0.75rem;
    gap: 0.3rem;
  }

  dd {
    font-family: ${e=>e.theme.font.display};
    font-size: 1.05rem;
    font-weight: 600;
    margin: 0.15rem 0 0;
    overflow-wrap: anywhere;
  }
`,W=S.span`
  border-top: 2px ${e=>e.$earlier?`dashed`:`solid`} ${e=>e.$earlier?e.theme.color.textMuted:e.theme.color.accent};
  flex: none;
  width: 0.9rem;
`,Te={faster:`good`,slower:`warn`},G={faster:`▲ `,slower:`▼ `},K={faster:` faster`,slower:` slower`},Ee=S.span`
  color: ${e=>e.theme.color[Te[e.$trend]??`text`]};
  font-weight: 600;
  position: relative;
  white-space: nowrap;
`,De=S.span`
  clip-path: inset(50%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
`,q=({value:e})=>(0,H.jsxs)(Ee,{$trend:e.trend,children:[G[e.trend]&&(0,H.jsx)(`span`,{"aria-hidden":`true`,children:G[e.trend]}),e.text,K[e.trend]&&(0,H.jsx)(De,{children:K[e.trend]})]}),Oe=S.svg`
  display: block;
  height: auto;
  overflow: visible;
  width: 100%;

  path { fill: none; stroke-width: 2px; vector-effect: non-scaling-stroke; }
  .axis { stroke: ${e=>e.theme.color.border}; stroke-width: 1px; }
  .earlier { stroke: ${e=>e.theme.color.textMuted}; stroke-dasharray: 5 4; }
  .latest { stroke: ${e=>e.theme.color.accent}; }
  circle.earlier { fill: ${e=>e.theme.color.surfaceSunken}; stroke-dasharray: none; stroke-width: 2; }
  circle.latest { fill: ${e=>e.theme.color.accent}; stroke: none; }
`,J=S.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.75rem;
  justify-content: space-between;
`,ke=S.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
`,Y=S.div`
  overflow-x: auto;
`,X=S.table`
  border-collapse: collapse;
  font-size: 0.85rem;
  width: 100%;

  th, td { padding: 0.35rem 0.1rem; text-align: right; vertical-align: top; }
  th:first-child, td:first-child { text-align: left; }
  thead th { color: ${e=>e.theme.color.textMuted}; font-size: 0.7rem; font-weight: 500; }
  tbody th { font-weight: 600; }
  td { white-space: nowrap; }
  tbody tr { border-top: 1px solid ${e=>e.theme.color.border}; }
  small { color: ${e=>e.theme.color.textMuted}; display: block; font-size: 0.75rem; font-weight: 400; }
`,Ae=S.span`
  background: ${e=>e.theme.color.accent};
  border-radius: 999px;
  display: block;
  height: 3px;
  margin: 0.25rem 0 0 auto;
  min-width: 2px;
`,je=S.button`
  background: none;
  border: 0;
  color: ${e=>e.theme.color.textMuted};
  cursor: pointer;
  font: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  justify-self: start;
  min-height: 2.75rem;
  padding: 0.25rem 0;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,Z=640,Me=170,Ne=8,Pe=({series:e,label:t})=>{let n=e.flat(),r=n.map(([e])=>e),i=Math.min(...r),a=Math.max(...r),o=Math.max(...n.map(([,e])=>e)),s=e=>a===i?Z/2:Ne+(e-i)/(a-i)*624,c=e=>162-(o>0?e/o:0)*154,l=e=>e.map(([e,t],n)=>`${n===0?`M`:`L`}${s(e).toFixed(1)} ${c(t).toFixed(1)}`).join(``),u=[[`earlier`,e[1]],[`latest`,e[0]]];return(0,H.jsxs)(`div`,{children:[(0,H.jsx)(J,{"aria-hidden":`true`,children:(0,H.jsx)(`span`,{children:P(o)})}),(0,H.jsxs)(Oe,{"aria-label":t,role:`img`,viewBox:`0 0 ${Z} ${Me}`,children:[(0,H.jsx)(`path`,{className:`axis`,d:`M0 162H${Z}`}),u.map(([e,t])=>(0,H.jsxs)(`g`,{children:[(0,H.jsx)(`path`,{className:e,d:l(t)}),t.map(([t,n])=>(0,H.jsx)(`circle`,{className:e,cx:s(t),cy:c(n),r:`6`},t))]},e))]}),(0,H.jsxs)(J,{"aria-hidden":`true`,children:[(0,H.jsxs)(`span`,{children:[`#`,i]}),a!==i&&(0,H.jsxs)(`span`,{children:[`#`,a]})]})]})},Fe=({trends:e})=>{let[t,n]=(0,k.useState)(null),[r,i]=(0,k.useState)(!1),a=(0,k.useId)(),o=e.find(e=>e.kind===t)??e[e.length-1],{latest:s,groups:c,name:l,parent:u}=o,[d,f]=c,p=s.series.some(e=>e.length>0),m=Math.max(0,...c.map(e=>e.averageSeconds??0)),h=e=>d.label===f?.label&&e.within?`${e.label}, ${e.within}`:e.label;return(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(xe,{$count:e.length,"aria-label":`reset trends choice`,role:`group`,children:e.map(e=>(0,H.jsxs)(Se,{$selected:e.kind===o.kind,"aria-label":`show ${e.name} trends`,"aria-pressed":e.kind===o.kind,onClick:()=>n(e.kind),type:`button`,variant:e.kind===o.kind?`prestige`:`neutral`,children:[(0,H.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),(0,H.jsx)(`span`,{children:e.name})]},e.kind))}),(0,H.jsxs)(Ce,{children:[(0,H.jsxs)(U,{children:[(0,H.jsxs)(we,{"aria-label":`${l} comparison`,children:[(0,H.jsxs)(`div`,{children:[(0,H.jsxs)(`dt`,{children:[(0,H.jsx)(W,{"aria-hidden":`true`}),h(d)]}),(0,H.jsx)(`dd`,{children:s.average})]}),f&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)(`div`,{children:[(0,H.jsxs)(`dt`,{children:[(0,H.jsx)(W,{$earlier:!0,"aria-hidden":`true`}),h(f)]}),(0,H.jsx)(`dd`,{children:s.earlierAverage})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`dt`,{children:`Improvement`}),(0,H.jsx)(`dd`,{children:(0,H.jsx)(q,{value:s.improvement})})]})]})]}),s.matched>0&&(0,H.jsx)(ke,{children:s.matched===1?`1 matching run`:`${s.matched} matching runs`}),p&&(0,H.jsx)(Pe,{label:`Time per ${l}, by run`,series:s.series}),s.runs.length>0&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)(je,{"aria-controls":a,"aria-expanded":r,onClick:()=>i(e=>!e),type:`button`,children:[(0,H.jsx)(`span`,{"aria-hidden":`true`,children:r?`▾`:`▸`}),` Run by run`]}),(0,H.jsx)(Y,{hidden:!r,id:a,children:r&&(0,H.jsxs)(X,{"aria-label":`${l} run by run`,children:[(0,H.jsx)(`thead`,{children:(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`th`,{scope:`col`,children:l}),(0,H.jsx)(`th`,{scope:`col`,children:h(d)}),f&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`th`,{scope:`col`,children:h(f)}),(0,H.jsx)(`th`,{scope:`col`,children:`Improvement`})]})]})}),(0,H.jsx)(`tbody`,{children:s.runs.map(e=>(0,H.jsxs)(`tr`,{children:[(0,H.jsxs)(`th`,{scope:`row`,children:[`#`,e.number]}),(0,H.jsx)(`td`,{children:e.time}),f&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`td`,{children:e.earlier}),(0,H.jsx)(`td`,{children:(0,H.jsx)(q,{value:e.improvement})})]})]},e.number))})]})})]})]}),(0,H.jsx)(U,{children:(0,H.jsx)(Y,{children:(0,H.jsxs)(X,{"aria-label":`${l} trend by ${u}`,children:[(0,H.jsx)(`thead`,{children:(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`th`,{scope:`col`,children:u}),(0,H.jsx)(`th`,{scope:`col`,children:`Runs`}),(0,H.jsx)(`th`,{scope:`col`,children:`Average`}),(0,H.jsx)(`th`,{scope:`col`,children:`Improvement`})]})}),(0,H.jsx)(`tbody`,{children:c.map(e=>(0,H.jsxs)(`tr`,{children:[(0,H.jsxs)(`th`,{scope:`row`,children:[e.shortLabel,e.within&&(0,H.jsx)(`small`,{children:e.within})]}),(0,H.jsx)(`td`,{children:e.count}),(0,H.jsxs)(`td`,{children:[e.average,e.averageSeconds!==null&&m>0&&(0,H.jsx)(Ae,{"aria-hidden":`true`,style:{width:`${e.averageSeconds/m*100}%`}})]}),(0,H.jsx)(`td`,{children:(0,H.jsx)(q,{value:e.improvement})})]},e.id))})]})})})]})]})},Q=S.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  container: stats / inline-size;
`,Ie=S.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,Le=S(m)`
  align-items: center;
  background: linear-gradient(160deg, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`,Re=S.span`
  font-size: 1.4rem;
  line-height: 1;
`,ze=S.span`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`,$=S.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`,Be=S(m)`
  border-left: 3px solid ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
  gap: 0.15rem;
`,Ve=S.h2`
  margin: 0;
`,He=S.button`
  align-items: center;
  background: none;
  border: 0;
  color: ${e=>e.theme.color.textMuted};
  cursor: pointer;
  display: flex;
  font-family: ${e=>e.theme.font.display};
  font-size: 0.85rem;
  font-weight: 600;
  gap: 0.45rem;
  letter-spacing: 0.04em;
  min-height: 2.75rem;
  padding: 0.25rem 0;
  width: 100%;
  text-align: left;
  text-transform: uppercase;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,Ue=S.div`
  &:not([hidden]) { display: grid; gap: 0.55rem; }
`,We=S.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`,Ge=S.div`
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
  padding: 0.5rem 0.6rem;
  ${e=>e.$wide?`grid-column: 1 / -1; align-items: baseline; flex-direction: row; flex-wrap: wrap; justify-content: space-between;`:``}

  dt {
    color: ${e=>e.theme.color.textMuted};
    font-size: 0.75rem;
  }

  dd {
    color: ${e=>e.theme.color.text};
    font-family: ${e=>e.theme.font.display};
    font-size: 1rem;
    font-weight: 600;
    margin: 0;
    overflow-wrap: anywhere;
  }
`,Ke=S.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 4px;
  overflow: hidden;

  span {
    background: ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
    display: block;
    height: 100%;
  }
`,qe=({game:e})=>{let{state:t}=e,[n,r]=(0,k.useState)({}),i=ge(t),a=be(t),o=_e(t).flatMap(e=>e.id===`factory`&&a.length>0?[e,{id:`resetTrends`,name:`Reset trends`,icon:`📉`,tone:`accent`,note:`Average game time per run`,trends:a}]:[e]);return(0,H.jsxs)(Q,{"aria-label":`stats page`,children:[(0,H.jsx)(h,{title:`Game Statistics`}),(0,H.jsx)(Ie,{"aria-label":`stats overview`,children:i.map(e=>(0,H.jsxs)(Le,{$raised:!0,"aria-label":`${e.label} ${e.value}`,children:[(0,H.jsx)(Re,{"aria-hidden":`true`,children:e.icon}),(0,H.jsx)(ze,{children:e.value}),(0,H.jsx)($,{children:e.label})]},e.id))}),o.map(e=>{let t=n[e.id]??!e.collapsedByDefault;return(0,H.jsx)(Je,{open:t,section:e,onToggle:()=>r(n=>({...n,[e.id]:!t}))},e.id)})]})},Je=({section:e,open:t,onToggle:n})=>{let r=(0,k.useId)();return(0,H.jsxs)(Be,{$tone:e.tone,"aria-label":`${e.name} stats`,children:[(0,H.jsx)(Ve,{children:(0,H.jsxs)(He,{"aria-controls":r,"aria-expanded":t,"aria-label":`${e.name} stats toggle`,onClick:n,type:`button`,children:[(0,H.jsx)(`span`,{"aria-hidden":`true`,children:t?`▾`:`▸`}),(0,H.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.name]})}),(0,H.jsx)(Ue,{id:r,hidden:!t,children:t&&(0,H.jsxs)(H.Fragment,{children:[e.note&&(0,H.jsx)($,{children:e.note}),e.trends&&(0,H.jsx)(Fe,{trends:e.trends}),e.stats&&(0,H.jsx)(We,{children:e.stats.map(t=>(0,H.jsxs)(Ge,{$wide:t.wide,children:[(0,H.jsx)(`dt`,{children:t.label}),(0,H.jsx)(`dd`,{"aria-label":`${t.label} ${t.value}`,children:t.value}),t.progress!==void 0&&(0,H.jsx)(Ke,{$tone:e.tone,"aria-hidden":`true`,children:(0,H.jsx)(`span`,{style:{width:`${Math.round(Math.min(1,Math.max(0,t.progress))*100)}%`}})})]},t.id))})]})})]})};export{qe as default};