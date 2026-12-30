import{n as e,r as t}from"./rolldown-runtime-BLXQ4ufn.js";import{Ai as n,Ca as r,Vi as i,Z as a,ya as o}from"./index-CuoMMDE7.js";import{n as s,t as c}from"./FactoryTab-CmndgmnA.js";var l=e({RootDiv:()=>f,default:()=>p}),u=t(r(),1),d=n(),f=o.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,p=({game:e})=>{let{state:t,actions:n}=e,[r,o]=(0,u.useState)(null);return(0,d.jsxs)(f,{children:[(0,d.jsx)(a,{title:`Factory Challenges`}),(0,d.jsx)(s,{onExit:n.exitChallenge,onStart:o,state:t}),(0,d.jsx)(c,{def:r?i.find(e=>e.id===r):null,onCancel:()=>o(null),onConfirm:()=>{n.enterChallenge(r),o(null)},state:t})]})};export{f as n,l as t};