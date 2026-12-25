import{r as n,z as g,j as a}from"./index-CJ4bNlF4.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),c=(...r)=>r.filter((t,e,o)=>!!t&&t.trim()!==""&&o.indexOf(t)===e).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var p={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=n.forwardRef(({color:r="currentColor",size:t=24,strokeWidth:e=2,absoluteStrokeWidth:o,className:l="",children:s,iconNode:d,...h},m)=>n.createElement("svg",{ref:m,...p,width:t,height:t,stroke:r,strokeWidth:o?Number(e)*24/Number(t):e,className:c("lucide",l),...h},[...d.map(([u,x])=>n.createElement(u,x)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i=(r,t)=>{const e=n.forwardRef(({className:o,...l},s)=>n.createElement(f,{ref:s,iconNode:t,className:c(`lucide-${k(r)}`,o),...l}));return e.displayName=`${r}`,e};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=i("Contrast",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 18a6 6 0 0 0 0-12v12z",key:"j4l70d"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b=i("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C=i("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);function j(){const{theme:r,toggleTheme:t}=g(),e=r==="dark";return a.jsxs("button",{type:"button",onClick:t,role:"switch","aria-checked":e,"aria-label":e?"Switch to light mode":"Switch to dark mode",title:e?"Switch to light mode":"Switch to dark mode",className:"group inline-flex h-8 items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#243B64]/30 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-slate-600",children:[a.jsx("span",{className:`relative flex h-5 w-9 items-center rounded-full p-0.5 transition-colors ${e?"bg-[#10B981]/25":"bg-slate-300"}`,children:a.jsx("span",{className:`flex h-4 w-4 items-center justify-center rounded-full shadow-xs transition-transform duration-200 ${e?"translate-x-4 bg-[#10B981] text-slate-950":"translate-x-0 bg-white text-[#243B64]"}`,children:e?a.jsx(b,{className:"h-2.5 w-2.5"}):a.jsx(w,{className:"h-2.5 w-2.5"})})}),a.jsx("span",{className:"hidden pr-1 sm:inline",children:e?"Dark":"Light"})]})}export{C as S,j as T,i as c};
