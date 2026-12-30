import{n as e,r as t}from"./rolldown-runtime-BLXQ4ufn.js";import{Ei as n,Li as r,Z as i,ha as a,ya as o}from"./index-C5ZbX4in.js";import{n as s,t as c}from"./FactoryTab-CiOds04M.js";var l=e({RootDiv:()=>f,default:()=>p}),u=t(o(),1),d=n(),f=a.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,p=({game:e})=>{let{state:t,actions:n}=e,[a,o]=(0,u.useState)(null);return(0,d.jsxs)(f,{children:[(0,d.jsx)(i,{title:`Factory Challenges`}),(0,d.jsx)(s,{onExit:n.exitChallenge,onStart:o,state:t}),(0,d.jsx)(c,{def:a?r.find(e=>e.id===a):null,onCancel:()=>o(null),onConfirm:()=>{n.enterChallenge(a),o(null)},state:t})]})};export{f as n,l as t};