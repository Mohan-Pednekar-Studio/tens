import{Ai as e,Dr as t,Fr as n,Qt as r,Sa as i,W as a,Z as o,Zt as s,ii as c,ya as l}from"./index-tVpXEYO0.js";var u=(e,n)=>{let{milestoneTrigger:i,trigger:a}=s[n];return t(e,i??a)||!i&&r(e,n)},d=e=>{let r=u(e,`factory`),i=u(e,`reboot`),a=[{id:`byteFoundry`,label:`Compile`,reached:r||u(e,`byteFoundry`)},{id:`storage`,label:`Storage Pools`,reached:r||u(e,`storage`)},{id:`factory`,label:`Factory`,reached:r},{id:`dataLakes`,label:`Data Lake`,reached:r||u(e,`dataLakes`)},{id:`power`,label:`Power`,reached:u(e,`power`)},{id:`firstPurge`,label:`Purge`,reached:i||t(e,{kind:`lifetimePurges`,min:1}),revealed:u(e,`purge`)||u(e,`googol`)},{id:`compute`,label:`Compute`,reached:u(e,`compute`)},{id:`overflow`,label:`DeGoogoled`,reached:n(e)},{id:`reboot`,label:`Reboot`,reached:i}];return{visible:a.filter(({reached:e,revealed:t})=>e||t),hasMore:a.some(({reached:e,revealed:t})=>!e&&!t)}},f=e(),p=l.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,m=l(a)`
  gap: 0.4rem;
`,h=l.ol`
  list-style: none;
  margin: 0;
  padding: 0 0 0 1.4rem;
  position: relative;
`,g=l.li`
  color: ${e=>e.$reached?e.theme.color.text:e.theme.color.textMuted};
  font-weight: 600;
  padding: 0.3rem 0;
  position: relative;

  li + &::after {
    border-left: 2px solid ${e=>e.theme.color.borderStrong};
    bottom: calc(100% - 0.55rem);
    content: '';
    height: 100%;
    left: -0.95rem;
    position: absolute;
  }

  &::before {
    background: ${e=>e.$reached?e.theme.color.good:`transparent`};
    border: 2px solid ${e=>e.$reached?e.theme.color.good:e.theme.color.textMuted};
    border-radius: 50%;
    content: '';
    height: 0.65rem;
    box-sizing: border-box;
    left: calc(-0.95rem + 1px - 0.325rem);
    position: absolute;
    top: 0.55rem;
    width: 0.65rem;
    z-index: 1;
  }
`,_=l.li`
  height: 1.65rem;
  position: relative;

  &::before {
    border-left: 2px dotted ${e=>e.theme.color.textMuted};
    content: '';
    height: 100%;
    left: -0.95rem;
    mask-image: linear-gradient(black, transparent);
    position: absolute;
  }
`,v=l.p`
  align-items: center;
  border-top: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  flex-wrap: wrap;
  font-size: 0.9rem;
  gap: 0.35rem;
  margin: 0.3rem 0 0;
  padding-top: 0.55rem;

  strong {
    color: ${e=>e.theme.color.text};
  }
`,y=l.span`
  color: ${e=>e.$color??e.theme.color.textMuted};
`,b=({game:e})=>{let{state:t}=e,n=i(),r=t.era?.count??0,a=t.eons?.balance??0,s=c(t),{visible:l,hasMore:u}=d(t);return(0,f.jsxs)(p,{children:[(0,f.jsx)(o,{title:`Milestones`}),(0,f.jsxs)(m,{"aria-label":`milestones page`,children:[(0,f.jsxs)(h,{"aria-label":`milestones category`,role:`list`,children:[l.map(e=>(0,f.jsx)(g,{"aria-label":`${e.label} milestone ${e.reached?`reached`:`not yet reached`}`,$reached:e.reached,children:e.label},e.id)),u&&(0,f.jsx)(_,{role:`listitem`,"aria-label":`More milestones to discover`})]}),r>0&&(0,f.jsxs)(v,{"aria-label":`reboot status`,children:[(0,f.jsx)(`span`,{"aria-hidden":`true`,children:`⏻`}),(0,f.jsxs)(`span`,{"aria-label":`${r} reboots`,children:[(0,f.jsx)(`strong`,{children:r}),` Reboots`]}),(0,f.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,f.jsxs)(`span`,{"aria-label":`${a} kernels held`,children:[(0,f.jsx)(`strong`,{children:a}),` Kernels`]}),s&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,f.jsx)(y,{$color:n.color.good,"aria-label":`reboot eligible now`,children:`✅ Eligible`})]})]})]})]})};export{b as default};