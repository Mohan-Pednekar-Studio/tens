import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$t as t,Ai as n,Ca as r,Dr as i,Er as a,Fr as o,Gi as s,Gr as c,Jr as l,Or as u,Pi as d,Rr as f,Ti as p,Un as m,W as h,Xn as g,Z as _,_i as v,ar as ee,bi as te,bn as ne,ca as re,cr as ie,di as y,fi as ae,fr as oe,ha as b,kn as se,li as ce,nr as le,oa as x,pr as ue,rr as de,tr as fe,vi as S,wn as pe,xa as me,xi as C,xn as w,ya as T,yi as E,yr as D}from"./index-CuoMMDE7.js";var O=e(r(),1),k=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,A=e=>y(Math.floor(k(e))),j=(e,t)=>t>0?Math.min(1,k(e)/t):0,M=e=>`+${y(Math.round((k(e)-1)*1e3)/10)}%`,N=e=>C(e)?e<59.95&&e>0?`${e<.05?`<0.1`:Math.round(e*10)/10}s`:w(Math.round(e)):`—`,P=e=>`×${y(Math.round(k(e)*100)/100)}`,F=e=>fe(e),I=e=>{let t=oe(k(e.purge?.count),!!e.prestigeSpeedBonusUnlocked,e),n=ie(e),r=pe(e),i=g(e);return{purge:t,playtime:n,stars:r,streak:i,total:t*n*r*i}},he=()=>d.filter(e=>!e.platformDependent),L=e=>({reached:b.filter(t=>k(e.owned?.[t.id])>0||k(e.purchased?.[t.id])>0),completedLevels:b.reduce((t,n)=>t+Math.max(0,k(e.purchaseLevels?.[n.id]??1)-1),0)}),R=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=k(e?.attempts)})}),{wins:t,attempts:n}},ge=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:w(e.activePlaySeconds)},F(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:A(F(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:A(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:A(se(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:P(I(e).total)}],_e=e=>{let t=F(e),n=k(e.era?.count),r=e.achievements?.counters??{},i=!!e.intro?.mainGameUnlocked,d=[];if(d.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:w(e.activePlaySeconds)},...t>0?[{id:`cycle`,label:`This Purge`,value:w(e.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:w(le(e))},...e.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:w(e.challenges.activeSeconds)}]:[]]}),i){let{reached:t,completedLevels:n}=L(e),r=k(e.resources?.[re]),i=t[t.length-1],a=ee(e),o=ue(r,ce(e));d.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:ae(r)},{id:`googol`,label:e.challenges?.active?`To goal`:`To Googol`,value:`${y(o)}%`,progress:o/100},{id:`tiers`,label:`Tiers reached`,value:`${t.length}/${b.length}`,progress:j(t.length,b.length)},{id:`highestTier`,label:`Top tier`,value:i?i.name:`—`},{id:`levels`,label:`Levels completed`,value:A(n)},...e.globalTickspeedMultiplier!==null&&e.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${A(e.globalTickspeedMultiplier)}`}]:[],...k(e.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:A(e.scaleUpCount)}]:[],...a===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${A(a)}`}]]})}let p=f(e)?a(e):0;if(d.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:A(r.pings)},{id:`capacity`,label:`Capacity`,value:ne(k(e.intro?.capacity),de(k(e.intro?.capacity),!!e.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${p}/${D()}`,progress:j(p,D())},{id:`flushed`,label:`Pools flushed`,value:`${m(e)}/${D()}`,progress:j(m(e),D())},{id:`reformats`,label:`Reformats`,value:A(r.reformats)}]}),t>0){let n=e.prestigeMuseum?.history?.[0];d.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:A(t)},{id:`points`,label:`Purge Points`,value:`${A(e.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${A(e.purge?.highestAward)} PP`},...n?[{id:`last`,label:`Last award`,value:`${A(n.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${A(e.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:o(e)?`On`:`Locked`},...k(r.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:A(r.handsFreePurges)}]:[]]})}let h=te(e);if(h.length>0&&d.push({id:`recentPrestiges`,name:`Recent Prestiges`,icon:`⏱️`,tone:`warn`,collapsedByDefault:!0,note:h.some(e=>e?.kind===`reboot`)?`Purge: game time. Reboot: active play.`:`Game time`,stats:h.map((e,t)=>({id:`prestige-${t}`,label:`${e?.kind===`reboot`?`Reboot`:`Purge`}${e?.number>0?` #${A(e.number)}`:``}`,value:C(e?.seconds)?w(e.seconds):`Not recorded`,wide:!0}))}),e.computeFlops?.pageUnlocked){let t=s.reduce((t,n)=>t+k(e.computeFlops?.owned?.[n.id]),0),n=s.filter(t=>k(e.computeFlops?.owned?.[t.id])>0).length;d.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:c(l(e))},{id:`units`,label:`Units owned`,value:A(t)},{id:`tiers`,label:`Tiers owned`,value:`${n}/${s.length}`,progress:j(n,s.length)}]})}if(n>0&&d.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:A(n)},{id:`kernels`,label:`Kernels`,value:A(e.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:A(Math.max(k(r.kernelsEarned),k(e.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:A(e.hyperscalerCount)}]}),t>0){let t=[...x].filter(t=>e.challenges?.completed?.[t]).length,n=R(e);d.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${t}/${x.size}`,progress:j(t,x.size)},{id:`entered`,label:`Runs started`,value:A(e.challenges?.enteredCount)},{id:`dailyWins`,label:`Sprint wins`,value:A(n.wins)},{id:`dailyStreak`,label:`Sprint streak`,value:A(e.daily?.streak)},{id:`dailyAttempts`,label:`Sprint attempts`,value:A(n.attempts)}]})}let g=he(),_=g.filter(t=>u(e,t.id)).length,v=I(e);return d.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${_}/${g.length}`,progress:j(_,g.length)},{id:`stars`,label:`Star bonus`,value:M(v.stars)},...e.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:P(v.purge)}]:[],...e.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:M(v.playtime)}]:[],...v.streak>1?[{id:`trialStreak`,label:`Sprint bonus`,value:M(v.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:P(v.total),wide:!0}]}),d},z={restage:{name:`Restage`,icon:`🧬`,parent:`Scale Up`,grandparent:`Overclock`},scaleUp:{name:`Scale Up`,icon:`📈`,parent:`Overclock`,grandparent:`Purge`},overclock:{name:`Overclock`,icon:`⏩`,parent:`Purge`,grandparent:null}},B=e=>e===null?{text:`—`,trend:`none`}:{text:P(e),trend:e>=1.005?`faster`:e<.995?`slower`:`same`},V=(e,t)=>t>0?`${e} #${A(t)}`:e,ve={"Scale Up":`scale up section`,Overclock:`overclock section`,Purge:`prestige section`},ye=(e,t)=>{let[n,r]=[e,t].map(e=>new Map(e?.runs??[])),i=new Map(S(e,t).runs.map(e=>[e.number,e.ratio]));return[...new Set([...n.keys(),...r.keys()])].sort((e,t)=>e-t).map(e=>({number:e,time:N(n.get(e)),earlier:N(r.get(e)),improvement:B(i.get(e)??null)}))},be=e=>{let n=e.era?.resetTrends;if(!n)return[];let r=n=>i(e,t[ve[n]]);return v.filter(e=>n.groups[e].length>0&&r(z[e].parent)).map(e=>{let t=z[e],i=n.groups[e],a=i.map((n,a)=>({id:`${e}-${a}`,label:V(t.parent,n.number),shortLabel:n.number>0?`#${A(n.number)}`:`—`,within:[t.grandparent&&n.within>0&&r(t.grandparent)?V(t.grandparent,n.within):null,n.endedEarly?`ended early`:null].filter(Boolean).join(`, `)||null,count:A(n.count),averageSeconds:E(n),average:N(E(n)),improvement:B(i[a+1]?S(n,i[a+1]).ratio:null)})),o=S(i[0],i[1]);return{kind:e,...t,groups:a,latest:{average:N(o.average??E(i[0])),earlierAverage:N(o.earlierAverage??E(i[1])),matched:o.runs.length,improvement:B(o.ratio),series:[i[0],i[1]].map(e=>(e?.runs??[]).filter(([,e])=>e!==null)),runs:ye(i[0],i[1])}}})},H=n(),xe=T.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(${e=>e.$count}, minmax(0, 1fr));
`,Se=T(p)`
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

  ${e=>e.$selected&&me`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,Ce=T.div`
  align-items: start;
  display: grid;
  gap: 0.55rem;

  @container stats (min-width: 38rem) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
`,U=T.div`
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: grid;
  gap: 0.5rem;
  min-width: 0;
  padding: 0.6rem;
`,we=T.dl`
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
`,W=T.span`
  border-top: 2px ${e=>e.$earlier?`dashed`:`solid`} ${e=>e.$earlier?e.theme.color.textMuted:e.theme.color.accent};
  flex: none;
  width: 0.9rem;
`,Te={faster:`good`,slower:`warn`},G={faster:`▲ `,slower:`▼ `},K={faster:` faster`,slower:` slower`},Ee=T.span`
  color: ${e=>e.theme.color[Te[e.$trend]??`text`]};
  font-weight: 600;
  position: relative;
  white-space: nowrap;
`,De=T.span`
  clip-path: inset(50%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
`,q=({value:e})=>(0,H.jsxs)(Ee,{$trend:e.trend,children:[G[e.trend]&&(0,H.jsx)(`span`,{"aria-hidden":`true`,children:G[e.trend]}),e.text,K[e.trend]&&(0,H.jsx)(De,{children:K[e.trend]})]}),Oe=T.svg`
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
`,J=T.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.75rem;
  justify-content: space-between;
`,ke=T.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
`,Y=T.div`
  overflow-x: auto;
`,X=T.table`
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
`,Ae=T.span`
  background: ${e=>e.theme.color.accent};
  border-radius: 999px;
  display: block;
  height: 3px;
  margin: 0.25rem 0 0 auto;
  min-width: 2px;
`,je=T.button`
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
`,Z=640,Me=170,Ne=8,Pe=({series:e,label:t})=>{let n=e.flat(),r=n.map(([e])=>e),i=Math.min(...r),a=Math.max(...r),o=Math.max(...n.map(([,e])=>e)),s=e=>a===i?Z/2:Ne+(e-i)/(a-i)*624,c=e=>162-(o>0?e/o:0)*154,l=e=>e.map(([e,t],n)=>`${n===0?`M`:`L`}${s(e).toFixed(1)} ${c(t).toFixed(1)}`).join(``),u=[[`earlier`,e[1]],[`latest`,e[0]]];return(0,H.jsxs)(`div`,{children:[(0,H.jsx)(J,{"aria-hidden":`true`,children:(0,H.jsx)(`span`,{children:N(o)})}),(0,H.jsxs)(Oe,{"aria-label":t,role:`img`,viewBox:`0 0 ${Z} ${Me}`,children:[(0,H.jsx)(`path`,{className:`axis`,d:`M0 162H${Z}`}),u.map(([e,t])=>(0,H.jsxs)(`g`,{children:[(0,H.jsx)(`path`,{className:e,d:l(t)}),t.map(([t,n])=>(0,H.jsx)(`circle`,{className:e,cx:s(t),cy:c(n),r:`6`},t))]},e))]}),(0,H.jsxs)(J,{"aria-hidden":`true`,children:[(0,H.jsxs)(`span`,{children:[`#`,i]}),a!==i&&(0,H.jsxs)(`span`,{children:[`#`,a]})]})]})},Fe=({trends:e})=>{let[t,n]=(0,O.useState)(null),[r,i]=(0,O.useState)(!1),a=(0,O.useId)(),o=e.find(e=>e.kind===t)??e[e.length-1],{latest:s,groups:c,name:l,parent:u}=o,[d,f]=c,p=s.series.some(e=>e.length>0),m=Math.max(0,...c.map(e=>e.averageSeconds??0)),h=e=>d.label===f?.label&&e.within?`${e.label}, ${e.within}`:e.label;return(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(xe,{$count:e.length,"aria-label":`reset trends choice`,role:`group`,children:e.map(e=>(0,H.jsxs)(Se,{$selected:e.kind===o.kind,"aria-label":`show ${e.name} trends`,"aria-pressed":e.kind===o.kind,onClick:()=>n(e.kind),type:`button`,variant:e.kind===o.kind?`prestige`:`neutral`,children:[(0,H.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),(0,H.jsx)(`span`,{children:e.name})]},e.kind))}),(0,H.jsxs)(Ce,{children:[(0,H.jsxs)(U,{children:[(0,H.jsxs)(we,{"aria-label":`${l} comparison`,children:[(0,H.jsxs)(`div`,{children:[(0,H.jsxs)(`dt`,{children:[(0,H.jsx)(W,{"aria-hidden":`true`}),h(d)]}),(0,H.jsx)(`dd`,{children:s.average})]}),f&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)(`div`,{children:[(0,H.jsxs)(`dt`,{children:[(0,H.jsx)(W,{$earlier:!0,"aria-hidden":`true`}),h(f)]}),(0,H.jsx)(`dd`,{children:s.earlierAverage})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`dt`,{children:`Improvement`}),(0,H.jsx)(`dd`,{children:(0,H.jsx)(q,{value:s.improvement})})]})]})]}),s.matched>0&&(0,H.jsx)(ke,{children:s.matched===1?`1 matching run`:`${s.matched} matching runs`}),p&&(0,H.jsx)(Pe,{label:`Time per ${l}, by run`,series:s.series}),s.runs.length>0&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)(je,{"aria-controls":a,"aria-expanded":r,onClick:()=>i(e=>!e),type:`button`,children:[(0,H.jsx)(`span`,{"aria-hidden":`true`,children:r?`▾`:`▸`}),` Run by run`]}),(0,H.jsx)(Y,{hidden:!r,id:a,children:r&&(0,H.jsxs)(X,{"aria-label":`${l} run by run`,children:[(0,H.jsx)(`thead`,{children:(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`th`,{scope:`col`,children:l}),(0,H.jsx)(`th`,{scope:`col`,children:h(d)}),f&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`th`,{scope:`col`,children:h(f)}),(0,H.jsx)(`th`,{scope:`col`,children:`Improvement`})]})]})}),(0,H.jsx)(`tbody`,{children:s.runs.map(e=>(0,H.jsxs)(`tr`,{children:[(0,H.jsxs)(`th`,{scope:`row`,children:[`#`,e.number]}),(0,H.jsx)(`td`,{children:e.time}),f&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`td`,{children:e.earlier}),(0,H.jsx)(`td`,{children:(0,H.jsx)(q,{value:e.improvement})})]})]},e.number))})]})})]})]}),(0,H.jsx)(U,{children:(0,H.jsx)(Y,{children:(0,H.jsxs)(X,{"aria-label":`${l} trend by ${u}`,children:[(0,H.jsx)(`thead`,{children:(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`th`,{scope:`col`,children:u}),(0,H.jsx)(`th`,{scope:`col`,children:`Runs`}),(0,H.jsx)(`th`,{scope:`col`,children:`Average`}),(0,H.jsx)(`th`,{scope:`col`,children:`Improvement`})]})}),(0,H.jsx)(`tbody`,{children:c.map(e=>(0,H.jsxs)(`tr`,{children:[(0,H.jsxs)(`th`,{scope:`row`,children:[e.shortLabel,e.within&&(0,H.jsx)(`small`,{children:e.within})]}),(0,H.jsx)(`td`,{children:e.count}),(0,H.jsxs)(`td`,{children:[e.average,e.averageSeconds!==null&&m>0&&(0,H.jsx)(Ae,{"aria-hidden":`true`,style:{width:`${e.averageSeconds/m*100}%`}})]}),(0,H.jsx)(`td`,{children:(0,H.jsx)(q,{value:e.improvement})})]},e.id))})]})})})]})]})},Q=T.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  container: stats / inline-size;
`,Ie=T.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,Le=T(h)`
  align-items: center;
  background: linear-gradient(160deg, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`,Re=T.span`
  font-size: 1.4rem;
  line-height: 1;
`,ze=T.span`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`,$=T.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`,Be=T(h)`
  border-left: 3px solid ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
  gap: 0.15rem;
`,Ve=T.h2`
  margin: 0;
`,He=T.button`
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
`,Ue=T.div`
  &:not([hidden]) { display: grid; gap: 0.55rem; }
`,We=T.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`,Ge=T.div`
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
`,Ke=T.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 4px;
  overflow: hidden;

  span {
    background: ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
    display: block;
    height: 100%;
  }
`,qe=({game:e})=>{let{state:t}=e,[n,r]=(0,O.useState)({}),i=ge(t),a=be(t),o=_e(t).flatMap(e=>e.id===`factory`&&a.length>0?[e,{id:`resetTrends`,name:`Reset trends`,icon:`📉`,tone:`accent`,note:`Average game time per run`,trends:a}]:[e]);return(0,H.jsxs)(Q,{"aria-label":`stats page`,children:[(0,H.jsx)(_,{title:`Game Statistics`}),(0,H.jsx)(Ie,{"aria-label":`stats overview`,children:i.map(e=>(0,H.jsxs)(Le,{$raised:!0,"aria-label":`${e.label} ${e.value}`,children:[(0,H.jsx)(Re,{"aria-hidden":`true`,children:e.icon}),(0,H.jsx)(ze,{children:e.value}),(0,H.jsx)($,{children:e.label})]},e.id))}),o.map(e=>{let t=n[e.id]??!e.collapsedByDefault;return(0,H.jsx)(Je,{open:t,section:e,onToggle:()=>r(n=>({...n,[e.id]:!t}))},e.id)})]})},Je=({section:e,open:t,onToggle:n})=>{let r=(0,O.useId)();return(0,H.jsxs)(Be,{$tone:e.tone,"aria-label":`${e.name} stats`,children:[(0,H.jsx)(Ve,{children:(0,H.jsxs)(He,{"aria-controls":r,"aria-expanded":t,"aria-label":`${e.name} stats toggle`,onClick:n,type:`button`,children:[(0,H.jsx)(`span`,{"aria-hidden":`true`,children:t?`▾`:`▸`}),(0,H.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.name]})}),(0,H.jsx)(Ue,{id:r,hidden:!t,children:t&&(0,H.jsxs)(H.Fragment,{children:[e.note&&(0,H.jsx)($,{children:e.note}),e.trends&&(0,H.jsx)(Fe,{trends:e.trends}),e.stats&&(0,H.jsx)(We,{children:e.stats.map(t=>(0,H.jsxs)(Ge,{$wide:t.wide,children:[(0,H.jsx)(`dt`,{children:t.label}),(0,H.jsx)(`dd`,{"aria-label":`${t.label} ${t.value}`,children:t.value}),t.progress!==void 0&&(0,H.jsx)(Ke,{$tone:e.tone,"aria-hidden":`true`,children:(0,H.jsx)(`span`,{style:{width:`${Math.round(Math.min(1,Math.max(0,t.progress))*100)}%`}})})]},t.id))})]})})]})};export{qe as default};