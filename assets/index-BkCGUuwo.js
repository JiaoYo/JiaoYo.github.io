import{d as je,z as p,b as K,as as Je,at as We,au as Ke,e as A,o as h,a6 as L,f as k,a8 as E,av as G,aw as It,a3 as u,ax as Bt,ay as M,a4 as Ee,az as Pt,g as I,c as se,aA as Ot,aB as Mt,aC as ot,aD as Qe,a5 as Ye,T as pt,Q as ae,a9 as lt,aE as Et,n as bt,aF as Ft,ab as Vt,ac as Ze,aG as Lt,aH as Ut,aI as st,aJ as Wt,aK as jt,aL as Yt,aM as Ht,aN as Xt,aO as nt,aP as Kt,U as Fe,aQ as Gt,aR as wt,aS as qt,aT as Jt,aU as Ve,aV as Le,aW as Ue,aX as Qt,aY as Zt,aZ as ea,a_ as rt,m as ta,$ as s,a$ as it,r as aa,N as na,an as oa,ao as la,w as O,h as oe,t as C,i as x,al as sa,b0 as ra,S as ct,W as ia,b1 as ca,O as da,B as ke,R as dt,b2 as ua,V as ut,C as fa,aq as W,b3 as ha,b4 as ft,b5 as Xe,b6 as Ae,b7 as Ie,b8 as Be,b9 as Pe,ba as va,bb as Oe,ai as ht,bc as ma,bd as ga,a1 as pa}from"./index-kh_m7GHm.js";import{D as ba}from"./DataTable-BPldnYUN.js";import{d as wa}from"./debounce-DFI7vW8e.js";import"./Pagination-kO9iz3CK.js";import"./Forward-Zhc2kQab.js";import"./Ellipsis-BI5MeGXN.js";import"./RadioGroup-2t12tfDT.js";var vt=je({name:"SlotMachineNumber",props:{clsPrefix:{type:String,required:!0},value:{type:[Number,String],required:!0},oldOriginalNumber:{type:Number,default:void 0},newOriginalNumber:{type:Number,default:void 0}},setup(e){const m=p(null),f=p(e.value),b=p(e.value),i=p("up"),d=p(!1),v=K(()=>d.value?`${e.clsPrefix}-base-slot-machine-current-number--${i.value}-scroll`:null),j=K(()=>d.value?`${e.clsPrefix}-base-slot-machine-old-number--${i.value}-scroll`:null);Je(Ke(e,"value"),(_,Y)=>{f.value=Y,b.value=_,We(re)});function re(){const _=e.newOriginalNumber,Y=e.oldOriginalNumber;Y===void 0||_===void 0||(_>Y?le("up"):Y>_&&le("down"))}function le(_){i.value=_,d.value=!1,We(()=>{var Y;(Y=m.value)==null||Y.offsetWidth,d.value=!0})}return()=>{const{clsPrefix:_}=e;return h(),A("span",{ref:m,class:E(`${_}-base-slot-machine-number`)},[f.value!==null?(h(),A("span",{key:0,class:E([`${_}-base-slot-machine-old-number ${_}-base-slot-machine-old-number--top`,j.value])},[L(()=>f.value)],2)):L(()=>null),k("span",{class:E([`${_}-base-slot-machine-current-number`,v.value])},[k("span",{ref:"numberWrapper",class:E([`${_}-base-slot-machine-current-number__inner`,typeof e.value!="number"&&`${_}-base-slot-machine-current-number__inner--not-number`])},[L(()=>b.value)],2)],2),f.value!==null?(h(),A("span",{key:2,class:E([`${_}-base-slot-machine-old-number ${_}-base-slot-machine-old-number--bottom`,j.value])},[L(()=>f.value)],2)):L(()=>null)],2)}}});const{cubicBezierEaseOut:Me}=It;function ya({duration:e=".2s"}={}){return[G("&.fade-up-width-expand-transition-leave-active",{transition:`
 opacity ${e} ${Me},
 max-width ${e} ${Me},
 transform ${e} ${Me}
 `}),G("&.fade-up-width-expand-transition-enter-active",{transition:`
 opacity ${e} ${Me},
 max-width ${e} ${Me},
 transform ${e} ${Me}
 `}),G("&.fade-up-width-expand-transition-enter-to",{opacity:1,transform:"translateX(0) translateY(0)"}),G("&.fade-up-width-expand-transition-enter-from",{maxWidth:"0 !important",opacity:0,transform:"translateY(60%)"}),G("&.fade-up-width-expand-transition-leave-from",{opacity:1,transform:"translateY(0)"}),G("&.fade-up-width-expand-transition-leave-to",{maxWidth:"0 !important",opacity:0,transform:"translateY(60%)"})]}var xa=G([G("@keyframes n-base-slot-machine-fade-up-in",`
 from {
 transform: translateY(60%);
 opacity: 0;
 }
 to {
 transform: translateY(0);
 opacity: 1;
 }
 `),G("@keyframes n-base-slot-machine-fade-down-in",`
 from {
 transform: translateY(-60%);
 opacity: 0;
 }
 to {
 transform: translateY(0);
 opacity: 1;
 }
 `),G("@keyframes n-base-slot-machine-fade-up-out",`
 from {
 transform: translateY(0%);
 opacity: 1;
 }
 to {
 transform: translateY(-60%);
 opacity: 0;
 }
 `),G("@keyframes n-base-slot-machine-fade-down-out",`
 from {
 transform: translateY(0%);
 opacity: 1;
 }
 to {
 transform: translateY(60%);
 opacity: 0;
 }
 `),u("base-slot-machine",`
 overflow: hidden;
 white-space: nowrap;
 display: inline-block;
 height: 18px;
 line-height: 18px;
 `,[u("base-slot-machine-number",`
 display: inline-block;
 position: relative;
 height: 18px;
 width: .6em;
 max-width: .6em;
 `,[ya({duration:".2s"}),Bt({duration:".2s",delay:"0s"}),u("base-slot-machine-old-number",`
 display: inline-block;
 opacity: 0;
 position: absolute;
 left: 0;
 right: 0;
 `,[M("top",{transform:"translateY(-100%)"}),M("bottom",{transform:"translateY(100%)"}),M("down-scroll",{animation:"n-base-slot-machine-fade-down-out .2s cubic-bezier(0, 0, .2, 1)",animationIterationCount:1}),M("up-scroll",{animation:"n-base-slot-machine-fade-up-out .2s cubic-bezier(0, 0, .2, 1)",animationIterationCount:1})]),u("base-slot-machine-current-number",`
 display: inline-block;
 position: absolute;
 left: 0;
 top: 0;
 bottom: 0;
 right: 0;
 opacity: 1;
 transform: translateY(0);
 width: .6em;
 `,[M("down-scroll",{animation:"n-base-slot-machine-fade-down-in .2s cubic-bezier(0, 0, .2, 1)",animationIterationCount:1}),M("up-scroll",{animation:"n-base-slot-machine-fade-up-in .2s cubic-bezier(0, 0, .2, 1)",animationIterationCount:1}),Ee("inner",`
 display: inline-block;
 position: absolute;
 right: 0;
 top: 0;
 width: .6em;
 `,[M("not-number",`
 right: unset;
 left: 0;
 `)])])])])]),ka=je({name:"BaseSlotMachine",props:{clsPrefix:{type:String,required:!0},value:{type:[Number,String],default:0},max:{type:Number,default:void 0},appeared:{type:Boolean,required:!0}},setup(e){Pt("-base-slot-machine",xa,Ke(e,"clsPrefix"));const m=p(),f=p(),b=K(()=>{if(typeof e.value=="string")return[];if(e.value<1)return[0];const i=[];let d=e.value;for(e.max!==void 0&&(d=Math.min(e.max,d));d>=1;)i.push(d%10),d/=10,d=Math.floor(d);return i.reverse(),i});return Je(Ke(e,"value"),(i,d)=>{typeof i=="string"?(f.value=void 0,m.value=void 0):typeof d=="string"?(f.value=i,m.value=void 0):(f.value=i,m.value=d)}),()=>{const{value:i,clsPrefix:d}=e;return typeof i=="number"?(h(),A("span",{key:1,class:E(`${d}-base-slot-machine`)},[I(Ot,{name:"fade-up-width-expand-transition",tag:"span"},{default:()=>b.value.map((v,j)=>(h(),se(vt,{clsPrefix:d,key:b.value.length-j-1,oldOriginalNumber:m.value,newOriginalNumber:f.value,value:v},null,8,["clsPrefix","oldOriginalNumber","newOriginalNumber","value"])))},1024),I(Mt,{key:"+",width:!0},{default:()=>e.max!==void 0&&e.max<i?(h(),se(vt,{key:2,clsPrefix:d,value:"+"},null,8,["clsPrefix"])):null},1024)],2)):(h(),A("span",{key:3,class:E(`${d}-base-slot-machine`)},[L(()=>i)],2))}}});function Sa(e){const{errorColor:m,infoColor:f,successColor:b,warningColor:i,fontFamily:d}=e;return{color:m,colorInfo:f,colorSuccess:b,colorError:m,colorWarning:i,fontSize:"12px",fontFamily:d}}const _a={common:ot,self:Sa};var $a=G([G("@keyframes badge-wave-spread",{from:{boxShadow:"0 0 0.5px 0px var(--n-ripple-color)",opacity:.6},to:{boxShadow:"0 0 0.5px 4.5px var(--n-ripple-color)",opacity:0}}),u("badge",`
 display: inline-flex;
 position: relative;
 vertical-align: middle;
 font-family: var(--n-font-family);
 `,[M("as-is",[u("badge-sup",{position:"static",transform:"translateX(0)"},[Qe({transformOrigin:"left bottom",originalTransform:"translateX(0)"})])]),M("dot",[u("badge-sup",`
 height: 8px;
 width: 8px;
 padding: 0;
 min-width: 8px;
 left: 100%;
 bottom: calc(100% - 4px);
 `,[G("::before","border-radius: 4px;")])]),u("badge-sup",`
 background: var(--n-color);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 color: #FFF;
 position: absolute;
 height: 18px;
 line-height: 18px;
 border-radius: 9px;
 padding: 0 6px;
 text-align: center;
 font-size: var(--n-font-size);
 transform: translateX(-50%);
 left: 100%;
 bottom: calc(100% - 9px);
 font-variant-numeric: tabular-nums;
 z-index: 2;
 display: flex;
 align-items: center;
 `,[Qe({transformOrigin:"left bottom",originalTransform:"translateX(-50%)"}),u("base-wave",{zIndex:1,animationDuration:"2s",animationIterationCount:"infinite",animationDelay:"1s",animationTimingFunction:"var(--n-ripple-bezier)",animationName:"badge-wave-spread"}),G("&::before",`
 opacity: 0;
 transform: scale(1);
 border-radius: 9px;
 content: "";
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 `)])])]);const za=["title"],Ca={...Ye.props,value:[String,Number],max:Number,dot:Boolean,type:{type:String,default:"default"},show:{type:Boolean,default:!0},showZero:Boolean,processing:Boolean,color:String,offset:Array};var at=je({name:"Badge",props:Ca,setup(e,{slots:m}){const{mergedClsPrefixRef:f,inlineThemeDisabled:b,mergedRtlRef:i}=lt(e),d=Ye("Badge","-badge",$a,_a,e,f),v=p(!1),j=()=>{v.value=!0},re=()=>{v.value=!1},le=K(()=>e.show&&(e.dot||e.value!==void 0&&!(!e.showZero&&Number(e.value)<=0)||!Et(m.value)));bt(()=>{le.value&&(v.value=!0)});const _=Ft("Badge",i,f),Y=K(()=>{const{type:H,color:q}=e,{common:{cubicBezierEaseInOut:U,cubicBezierEaseOut:F},self:{[Vt("color",H)]:g,fontFamily:D,fontSize:V}}=d.value;return{"--n-font-size":V,"--n-font-family":D,"--n-color":q||g,"--n-ripple-color":q||g,"--n-bezier":U,"--n-ripple-bezier":F}}),ne=b?Ze("badge",K(()=>{let H="";const{type:q,color:U}=e;return q&&(H+=q[0]),U&&(H+=Lt(U)),H}),Y,e):void 0,ie=K(()=>{const{offset:H}=e;if(!H)return;const[q,U]=H,F=typeof q=="number"?`${q}px`:q,g=typeof U=="number"?`${U}px`:U;return{transform:`translate(calc(${_!=null&&_.value?"50%":"-50%"} + ${F}), ${g})`}});return{rtlEnabled:_,mergedClsPrefix:f,appeared:v,showBadge:le,handleAfterEnter:j,handleAfterLeave:re,cssVars:b?void 0:Y,themeClass:ne==null?void 0:ne.themeClass,onRender:ne==null?void 0:ne.onRender,offsetStyle:ie}},render(){var d;const{mergedClsPrefix:e,onRender:m,themeClass:f,$slots:b}=this;m==null||m();const i=(d=b.default)==null?void 0:d.call(b);return h(),A("div",{class:E([`${e}-badge`,this.rtlEnabled&&`${e}-badge--rtl`,f,{[`${e}-badge--dot`]:this.dot,[`${e}-badge--as-is`]:!i}]),style:ae(this.cssVars)},[L(()=>i),(h(),se(pt,{name:"fade-in-scale-up-transition",onAfterEnter:this.handleAfterEnter,onAfterLeave:this.handleAfterLeave},{default:()=>this.showBadge?(h(),A("sup",{key:1,class:E(`${e}-badge-sup`),title:Ut(this.value),style:ae(this.offsetStyle)},[L(()=>st(b.value,()=>[this.dot?null:(h(),se(ka,{key:2,clsPrefix:e,appeared:this.appeared,max:this.max,value:this.value},null,8,["clsPrefix","appeared","max","value"]))])),this.processing?(h(),se(Wt,{key:0,clsPrefix:e},null,8,["clsPrefix"])):L(()=>null)],14,za)):null},1032,["onAfterEnter","onAfterLeave"]))],6)}});function Da(e){const m="rgba(0, 0, 0, .85)",f="0 2px 8px 0 rgba(0, 0, 0, 0.12)",{railColor:b,primaryColor:i,baseColor:d,cardColor:v,modalColor:j,popoverColor:re,borderRadius:le,fontSize:_,opacityDisabled:Y}=e;return{...jt,fontSize:_,markFontSize:_,railColor:b,railColorHover:b,fillColor:i,fillColorHover:i,opacityDisabled:Y,handleColor:"#FFF",dotColor:v,dotColorModal:j,dotColorPopover:re,handleBoxShadow:"0 1px 4px 0 rgba(0, 0, 0, 0.3), inset 0 0 1px 0 rgba(0, 0, 0, 0.05)",handleBoxShadowHover:"0 1px 4px 0 rgba(0, 0, 0, 0.3), inset 0 0 1px 0 rgba(0, 0, 0, 0.05)",handleBoxShadowActive:"0 1px 4px 0 rgba(0, 0, 0, 0.3), inset 0 0 1px 0 rgba(0, 0, 0, 0.05)",handleBoxShadowFocus:"0 1px 4px 0 rgba(0, 0, 0, 0.3), inset 0 0 1px 0 rgba(0, 0, 0, 0.05)",indicatorColor:m,indicatorBoxShadow:f,indicatorTextColor:d,indicatorBorderRadius:le,dotBorder:`2px solid ${b}`,dotBorderActive:`2px solid ${i}`,dotBoxShadow:""}}const Ta={common:ot,self:Da};var Ra=G([u("slider",`
 display: block;
 padding: calc((var(--n-handle-size) - var(--n-rail-height)) / 2) 0;
 position: relative;
 z-index: 0;
 width: 100%;
 cursor: pointer;
 user-select: none;
 -webkit-user-select: none;
 `,[M("reverse",[u("slider-handles",[u("slider-handle-wrapper",`
 transform: translate(50%, -50%);
 `)]),u("slider-dots",[u("slider-dot",`
 transform: translateX(50%, -50%);
 `)]),M("vertical",[u("slider-handles",[u("slider-handle-wrapper",`
 transform: translate(-50%, -50%);
 `)]),u("slider-marks",[u("slider-mark",`
 transform: translateY(calc(-50% + var(--n-dot-height) / 2));
 `)]),u("slider-dots",[u("slider-dot",`
 transform: translateX(-50%) translateY(0);
 `)])])]),M("vertical",`
 box-sizing: content-box;
 padding: 0 calc((var(--n-handle-size) - var(--n-rail-height)) / 2);
 width: var(--n-rail-width-vertical);
 height: 100%;
 `,[u("slider-handles",`
 top: calc(var(--n-handle-size) / 2);
 right: 0;
 bottom: calc(var(--n-handle-size) / 2);
 left: 0;
 `,[u("slider-handle-wrapper",`
 top: unset;
 left: 50%;
 transform: translate(-50%, 50%);
 `)]),u("slider-rail",`
 height: 100%;
 `,[Ee("fill",`
 top: unset;
 right: 0;
 bottom: unset;
 left: 0;
 `)]),M("with-mark",`
 width: var(--n-rail-width-vertical);
 margin: 0 32px 0 8px;
 `),u("slider-marks",`
 top: calc(var(--n-handle-size) / 2);
 right: unset;
 bottom: calc(var(--n-handle-size) / 2);
 left: 22px;
 font-size: var(--n-mark-font-size);
 `,[u("slider-mark",`
 transform: translateY(50%);
 white-space: nowrap;
 `)]),u("slider-dots",`
 top: calc(var(--n-handle-size) / 2);
 right: unset;
 bottom: calc(var(--n-handle-size) / 2);
 left: 50%;
 `,[u("slider-dot",`
 transform: translateX(-50%) translateY(50%);
 `)])]),M("disabled",`
 cursor: not-allowed;
 opacity: var(--n-opacity-disabled);
 `,[u("slider-handle",`
 cursor: not-allowed;
 `)]),M("with-mark",`
 width: 100%;
 margin: 8px 0 32px 0;
 `),G("&:hover",[u("slider-rail",{backgroundColor:"var(--n-rail-color-hover)"},[Ee("fill",{backgroundColor:"var(--n-fill-color-hover)"})]),u("slider-handle",{boxShadow:"var(--n-handle-box-shadow-hover)"})]),M("active",[u("slider-rail",{backgroundColor:"var(--n-rail-color-hover)"},[Ee("fill",{backgroundColor:"var(--n-fill-color-hover)"})]),u("slider-handle",{boxShadow:"var(--n-handle-box-shadow-hover)"})]),u("slider-marks",`
 position: absolute;
 top: 18px;
 left: calc(var(--n-handle-size) / 2);
 right: calc(var(--n-handle-size) / 2);
 `,[u("slider-mark",`
 position: absolute;
 transform: translateX(-50%);
 white-space: nowrap;
 `)]),u("slider-rail",`
 width: 100%;
 position: relative;
 height: var(--n-rail-height);
 background-color: var(--n-rail-color);
 transition: background-color .3s var(--n-bezier);
 border-radius: calc(var(--n-rail-height) / 2);
 `,[Ee("fill",`
 position: absolute;
 top: 0;
 bottom: 0;
 border-radius: calc(var(--n-rail-height) / 2);
 transition: background-color .3s var(--n-bezier);
 background-color: var(--n-fill-color);
 `)]),u("slider-handles",`
 position: absolute;
 top: 0;
 right: calc(var(--n-handle-size) / 2);
 bottom: 0;
 left: calc(var(--n-handle-size) / 2);
 `,[u("slider-handle-wrapper",`
 outline: none;
 position: absolute;
 top: 50%;
 transform: translate(-50%, -50%);
 cursor: pointer;
 display: flex;
 `,[u("slider-handle",`
 height: var(--n-handle-size);
 width: var(--n-handle-size);
 border-radius: 50%;
 overflow: hidden;
 transition: box-shadow .2s var(--n-bezier), background-color .3s var(--n-bezier);
 background-color: var(--n-handle-color);
 box-shadow: var(--n-handle-box-shadow);
 `,[G("&:hover",`
 box-shadow: var(--n-handle-box-shadow-hover);
 `)]),G("&:focus",[u("slider-handle",`
 box-shadow: var(--n-handle-box-shadow-focus);
 `,[G("&:hover",`
 box-shadow: var(--n-handle-box-shadow-active);
 `)])])])]),u("slider-dots",`
 position: absolute;
 top: 50%;
 left: calc(var(--n-handle-size) / 2);
 right: calc(var(--n-handle-size) / 2);
 `,[M("transition-disabled",[u("slider-dot","transition: none;")]),u("slider-dot",`
 transition:
 border-color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 position: absolute;
 transform: translate(-50%, -50%);
 height: var(--n-dot-height);
 width: var(--n-dot-width);
 border-radius: var(--n-dot-border-radius);
 overflow: hidden;
 box-sizing: border-box;
 border: var(--n-dot-border);
 background-color: var(--n-dot-color);
 `,[M("active","border: var(--n-dot-border-active);")])])]),u("slider-handle-indicator",`
 font-size: var(--n-font-size);
 padding: 6px 10px;
 border-radius: var(--n-indicator-border-radius);
 color: var(--n-indicator-text-color);
 background-color: var(--n-indicator-color);
 box-shadow: var(--n-indicator-box-shadow);
 `,[Qe()]),u("slider-handle-indicator",`
 font-size: var(--n-font-size);
 padding: 6px 10px;
 border-radius: var(--n-indicator-border-radius);
 color: var(--n-indicator-text-color);
 background-color: var(--n-indicator-color);
 box-shadow: var(--n-indicator-box-shadow);
 `,[M("top",`
 margin-bottom: 12px;
 `),M("right",`
 margin-left: 12px;
 `),M("bottom",`
 margin-top: 12px;
 `),M("left",`
 margin-right: 12px;
 `),Qe()]),Yt(u("slider",[u("slider-dot","background-color: var(--n-dot-color-modal);")])),Ht(u("slider",[u("slider-dot","background-color: var(--n-dot-color-popover);")]))]);function mt(e){return window.TouchEvent&&e instanceof window.TouchEvent}function gt(){const e=new Map,m=f=>b=>{e.set(f,b)};return Xt(()=>{e.clear()}),[e,m]}const Na=["tabindex","aria-valuenow","aria-valuemin","aria-valuemax","aria-orientation","aria-disabled","onFocus","onBlur","onMouseenter","onMouseleave"],Aa=["onKeydown","onMousedown","onTouchstart"],Ia=0,Ba={...Ye.props,to:nt.propTo,defaultValue:{type:[Number,Array],default:0},marks:Object,disabled:{type:Boolean,default:void 0},formatTooltip:Function,keyboard:{type:Boolean,default:!0},min:{type:Number,default:0},max:{type:Number,default:100},step:{type:[Number,String],default:1},range:Boolean,value:[Number,Array],placement:String,showTooltip:{type:Boolean,default:void 0},tooltip:{type:Boolean,default:!0},vertical:Boolean,reverse:Boolean,"onUpdate:value":[Function,Array],onUpdateValue:[Function,Array],onDragstart:[Function],onDragend:[Function]};var Pa=je({name:"Slider",props:Ba,slots:Object,setup(e){const{mergedClsPrefixRef:m,namespaceRef:f,inlineThemeDisabled:b}=lt(e),i=Ye("Slider","-slider",Ra,Ta,e,m),d=p(null),[v,j]=gt(),[re,le]=gt(),_=p(new Set),Y=Gt(e),{mergedDisabledRef:ne}=Y,ie=K(()=>{const{step:t}=e;if(Number(t)<=0||t==="mark")return 0;const a=t.toString();let n=0;return a.includes(".")&&(n=a.length-a.indexOf(".")-1),n}),H=p(e.defaultValue),q=Ke(e,"value"),U=wt(q,H),F=K(()=>{const{value:t}=U;return(e.range?t:[t]).map(ze)}),g=K(()=>F.value.length>2),D=K(()=>e.placement===void 0?e.vertical?"right":"top":e.placement),V=K(()=>{const{marks:t}=e;return t?Object.keys(t).map(Number.parseFloat):null}),X=p(-1),ce=p(-1),J=p(-1),Q=p(!1),de=p(!1),ue=K(()=>{const{vertical:t,reverse:a}=e;return t?a?"top":"bottom":a?"right":"left"}),he=K(()=>{if(g.value)return;const t=F.value,a=Ce(e.range?Math.min(...t):e.min),n=Ce(e.range?Math.max(...t):t[0]),{value:c}=ue;return e.vertical?{[c]:`${a}%`,height:`${n-a}%`}:{[c]:`${a}%`,width:`${n-a}%`}}),pe=K(()=>{const t=[],{marks:a}=e;if(a){const n=F.value.slice();n.sort((te,Z)=>te-Z);const{value:c}=ue,{value:z}=g,{range:S}=e,fe=z?()=>!1:te=>S?te>=n[0]&&te<=n[n.length-1]:te<=n[0];for(const te of Object.keys(a)){const Z=Number(te);t.push({active:fe(Z),key:Z,label:a[te],style:{[c]:`${Ce(Z)}%`}})}}return t});function Se(t,a){const n=Ce(t),{value:c}=ue;return{[c]:`${n}%`,zIndex:a===X.value?1:0}}function ve(t){return e.showTooltip||J.value===t||X.value===t&&Q.value}function me(t){return Q.value?!(X.value===t&&ce.value===t):!0}function ye(t){var a;~t&&(X.value=t,(a=v.get(t))==null||a.focus())}function be(){re.forEach((t,a)=>{ve(a)&&t.syncPosition()})}function He(t){const{"onUpdate:value":a,onUpdateValue:n}=e,{nTriggerFormInput:c,nTriggerFormChange:z}=Y;n&&Ve(n,t),a&&Ve(a,t),H.value=t,c(),z()}function ee(t){const{range:a}=e;if(a){if(Array.isArray(t)){const{value:n}=F;t.join()!==n.join()&&He(t)}}else Array.isArray(t)||F.value[0]!==t&&He(t)}function we(t,a){if(e.range){const n=F.value.slice();n.splice(a,1,t),ee(n)}else ee(t)}function $e(t,a,n){const c=n!==void 0;n||(n=t-a>0?1:-1);const z=V.value||[],{step:S}=e;if(S==="mark"){const Z=xe(t,z.concat(a),c?n:void 0);return Z?Z.value:a}if(S<=0)return a;const{value:fe}=ie;let te;if(c){const Z=Number((a/S).toFixed(fe)),ge=Math.floor(Z),Re=Z>ge?ge:ge-1,Ne=Z<ge?ge:ge+1;te=xe(a,[Number((Re*S).toFixed(fe)),Number((Ne*S).toFixed(fe)),...z],n)}else{const Z=Ge(t);te=xe(t,[...z,Z])}return te?ze(te.value):a}function ze(t){return Math.min(e.max,Math.max(e.min,t))}function Ce(t){const{max:a,min:n}=e;return(t-n)/(a-n)*100}function De(t){const{max:a,min:n}=e;return n+(a-n)*t}function Ge(t){const{step:a,min:n}=e;if(Number(a)<=0||a==="mark")return t;const c=Math.round((t-n)/a)*a+n;return Number(c.toFixed(ie.value))}function xe(t,a=V.value,n){if(!(a!=null&&a.length))return null;let c=null,z=-1;for(;++z<a.length;){const S=a[z]-t,fe=Math.abs(S);(n===void 0||S*n>0)&&(c===null||fe<c.distance)&&(c={index:z,distance:fe,value:a[z]})}return c}function qe(t){const a=d.value;if(!a)return;const n=mt(t)?t.touches[0]:t,c=a.getBoundingClientRect();let z;return e.vertical?z=(c.bottom-n.clientY)/c.height:z=(n.clientX-c.left)/c.width,e.reverse&&(z=1-z),De(z)}function et(t){if(ne.value||!e.keyboard)return;const{vertical:a,reverse:n}=e;switch(t.key){case"ArrowUp":t.preventDefault(),Te(a&&n?-1:1);break;case"ArrowRight":t.preventDefault(),Te(!a&&n?-1:1);break;case"ArrowDown":t.preventDefault(),Te(a&&n?1:-1);break;case"ArrowLeft":t.preventDefault(),Te(!a&&n?1:-1)}}function Te(t){const a=X.value;if(a===-1)return;const{step:n}=e,c=F.value[a];we($e(Number(n)<=0||n==="mark"?c:c+n*t,c,t>0?1:-1),a)}function tt(t){var z;if(ne.value||!mt(t)&&t.button!==Ia)return;const a=qe(t);if(a===void 0)return;const n=F.value.slice(),c=e.range?((z=xe(a,n))==null?void 0:z.index)??-1:0;c!==-1&&(t.preventDefault(),ye(c),_e(),we($e(a,F.value[c]),c))}function _e(){Q.value||(Q.value=!0,e.onDragstart&&Ve(e.onDragstart),Le("touchend",document,y),Le("mouseup",document,y),Le("touchmove",document,l),Le("mousemove",document,l))}function o(){Q.value&&(Q.value=!1,e.onDragend&&Ve(e.onDragend),Ue("touchend",document,y),Ue("mouseup",document,y),Ue("touchmove",document,l),Ue("mousemove",document,l))}function l(t){const{value:a}=X;if(!Q.value||a===-1){o();return}const n=qe(t);n!==void 0&&we($e(n,F.value[a]),a)}function y(){o()}function r(t){X.value=t,ne.value||(J.value=t)}function w(t){X.value===t&&(X.value=-1,o()),J.value===t&&(J.value=-1)}function T(t){J.value=t}function R(t){J.value===t&&(J.value=-1)}Je(X,(t,a)=>void We(()=>ce.value=a)),Je(U,()=>{if(e.marks){if(de.value)return;de.value=!0,We(()=>{de.value=!1})}We(be)}),qt(()=>{o()});const N=K(()=>{const{self:{markFontSize:t,railColor:a,railColorHover:n,fillColor:c,fillColorHover:z,handleColor:S,opacityDisabled:fe,dotColor:te,dotColorModal:Z,handleBoxShadow:ge,handleBoxShadowHover:Re,handleBoxShadowActive:Ne,handleBoxShadowFocus:yt,dotBorder:xt,dotBoxShadow:kt,railHeight:St,railWidthVertical:_t,handleSize:$t,dotHeight:zt,dotWidth:Ct,dotBorderRadius:Dt,fontSize:Tt,dotBorderActive:Rt,dotColorPopover:Nt},common:{cubicBezierEaseInOut:At}}=i.value;return{"--n-bezier":At,"--n-dot-border":xt,"--n-dot-border-active":Rt,"--n-dot-border-radius":Dt,"--n-dot-box-shadow":kt,"--n-dot-color":te,"--n-dot-color-modal":Z,"--n-dot-color-popover":Nt,"--n-dot-height":zt,"--n-dot-width":Ct,"--n-fill-color":c,"--n-fill-color-hover":z,"--n-font-size":Tt,"--n-handle-box-shadow":ge,"--n-handle-box-shadow-active":Ne,"--n-handle-box-shadow-focus":yt,"--n-handle-box-shadow-hover":Re,"--n-handle-color":S,"--n-handle-size":$t,"--n-opacity-disabled":fe,"--n-rail-color":a,"--n-rail-color-hover":n,"--n-rail-height":St,"--n-rail-width-vertical":_t,"--n-mark-font-size":t}}),$=b?Ze("slider",void 0,N,e):void 0,B=K(()=>{const{self:{fontSize:t,indicatorColor:a,indicatorBoxShadow:n,indicatorTextColor:c,indicatorBorderRadius:z}}=i.value;return{"--n-font-size":t,"--n-indicator-border-radius":z,"--n-indicator-box-shadow":n,"--n-indicator-color":a,"--n-indicator-text-color":c}}),P=b?Ze("slider-indicator",void 0,B,e):void 0;return{mergedClsPrefix:m,namespace:f,uncontrolledValue:H,mergedValue:U,mergedDisabled:ne,mergedPlacement:D,isMounted:Jt(),adjustedTo:nt(e),dotTransitionDisabled:de,markInfos:pe,isShowTooltip:ve,shouldKeepTooltipTransition:me,handleRailRef:d,setHandleRefs:j,setFollowerRefs:le,fillStyle:he,getHandleStyle:Se,activeIndex:X,arrifiedValues:F,followerEnabledIndexSet:_,handleRailMouseDown:tt,handleHandleFocus:r,handleHandleBlur:w,handleHandleMouseEnter:T,handleHandleMouseLeave:R,handleRailKeyDown:et,indicatorCssVars:b?void 0:B,indicatorThemeClass:P==null?void 0:P.themeClass,indicatorOnRender:P==null?void 0:P.onRender,cssVars:b?void 0:N,themeClass:$==null?void 0:$.themeClass,onRender:$==null?void 0:$.onRender}},render(){var b;const{mergedClsPrefix:e,themeClass:m,formatTooltip:f}=this;return(b=this.onRender)==null||b.call(this),h(),A("div",{class:E([`${e}-slider`,m,{[`${e}-slider--disabled`]:this.mergedDisabled,[`${e}-slider--active`]:this.activeIndex!==-1,[`${e}-slider--with-mark`]:this.marks,[`${e}-slider--vertical`]:this.vertical,[`${e}-slider--reverse`]:this.reverse}]),style:ae(this.cssVars),onKeydown:this.handleRailKeyDown,onMousedown:this.handleRailMouseDown,onTouchstart:this.handleRailMouseDown},[k("div",{class:E(`${e}-slider-rail`)},[k("div",{class:E(`${e}-slider-rail__fill`),style:ae(this.fillStyle)},null,6),this.marks?(h(),A("div",{key:0,class:E([`${e}-slider-dots`,this.dotTransitionDisabled&&`${e}-slider-dots--transition-disabled`])},[L(()=>this.markInfos.map(i=>(h(),A("div",{key:i.key,class:E([`${e}-slider-dot`,{[`${e}-slider-dot--active`]:i.active}]),style:ae(i.style)},null,6))))],2)):L(()=>null),k("div",{ref:"handleRailRef",class:E(`${e}-slider-handles`)},[L(()=>this.arrifiedValues.map((i,d)=>{const v=this.isShowTooltip(d);return h(),se(Kt,null,{default:()=>[(h(),se(Qt,null,{default:()=>(h(),A("div",{ref:this.setHandleRefs(d),class:E(`${e}-slider-handle-wrapper`),tabindex:this.mergedDisabled?-1:0,role:"slider","aria-valuenow":i,"aria-valuemin":this.min,"aria-valuemax":this.max,"aria-orientation":this.vertical?"vertical":"horizontal","aria-disabled":this.disabled,style:ae(this.getHandleStyle(i,d)),onFocus:()=>{this.handleHandleFocus(d)},onBlur:()=>{this.handleHandleBlur(d)},onMouseenter:()=>{this.handleHandleMouseEnter(d)},onMouseleave:()=>{this.handleHandleMouseLeave(d)}},[L(()=>st(this.$slots.thumb,()=>[(h(),A("div",{class:E(`${e}-slider-handle`)},null,2))]))],46,Na))},1024)),this.tooltip&&(h(),se(Zt,{ref:this.setFollowerRefs(d),show:v,to:this.adjustedTo,enabled:this.showTooltip&&!this.range||this.followerEnabledIndexSet.has(d),teleportDisabled:this.adjustedTo===nt.tdkey,placement:this.mergedPlacement,containerClass:this.namespace},{default:()=>(h(),se(pt,{name:"fade-in-scale-up-transition",appear:this.isMounted,css:this.shouldKeepTooltipTransition(d),onEnter:()=>{this.followerEnabledIndexSet.add(d)},onAfterLeave:()=>{this.followerEnabledIndexSet.delete(d)}},{default:()=>{var j;return v?((j=this.indicatorOnRender)==null||j.call(this),h(),A("div",{key:1,class:E([`${e}-slider-handle-indicator`,this.indicatorThemeClass,`${e}-slider-handle-indicator--${this.mergedPlacement}`]),style:ae(this.indicatorCssVars)},[typeof f=="function"?(h(),A(Fe,{key:0},[L(()=>f(i))],64)):(h(),A(Fe,{key:1},[L(()=>i)],64))],6)):null}},1032,["appear","css","onEnter","onAfterLeave"]))},1032,["show","to","enabled","teleportDisabled","placement","containerClass"]))]},1024)}))],2),this.marks?(h(),A("div",{key:2,class:E(`${e}-slider-marks`)},[L(()=>this.markInfos.map(i=>(h(),A("div",{key:i.key,class:E(`${e}-slider-mark`),style:ae(i.style)},[typeof i.label=="function"?(h(),A(Fe,{key:0},[L(()=>i.label())],64)):(h(),A(Fe,{key:1},[L(()=>i.label)],64))],6))))],2)):L(()=>null)],2)],46,Aa)}});function Oa(e){const{primaryColorHover:m,borderColor:f}=e;return{resizableTriggerColorHover:m,resizableTriggerColor:f}}const Ma={common:ot,self:Oa};var Ea=u("split",`
 display: flex;
 width: 100%;
 height: 100%;
`,[M("horizontal",`
 flex-direction: row;
 `),M("vertical",`
 flex-direction: column;
 `),u("split-pane-1",`
 overflow: hidden;
 `),u("split-pane-2",`
 overflow: hidden;
 flex: 1;
 `),Ee("resize-trigger",`
 background-color: var(--n-resize-trigger-color);
 transition: background-color .3s var(--n-bezier);
 `,[M("hover",`
 background-color: var(--n-resize-trigger-color-hover);
 `),G("&:hover",`
 background-color: var(--n-resize-trigger-color-hover);
 `)])]);const Fa=["onMousedown"],Va={...Ye.props,direction:{type:String,default:"horizontal"},resizeTriggerSize:{type:Number,default:3},disabled:Boolean,defaultSize:{type:[String,Number],default:.5},"onUpdate:size":[Function,Array],onUpdateSize:[Function,Array],size:[String,Number],min:{type:[String,Number],default:0},max:{type:[String,Number],default:1},pane1Class:String,pane1Style:[Object,String],pane2Class:String,pane2Style:[Object,String],onDragStart:Function,onDragMove:Function,onDragEnd:Function,watchProps:Array};var La=je({name:"Split",props:Va,slots:Object,setup(e){var g;const{mergedClsPrefixRef:m,inlineThemeDisabled:f}=lt(e),b=Ye("Split","-split",Ea,Ma,e,m),i=K(()=>{const{common:{cubicBezierEaseInOut:D},self:{resizableTriggerColor:V,resizableTriggerColorHover:X}}=b.value;return{"--n-bezier":D,"--n-resize-trigger-color":V,"--n-resize-trigger-color-hover":X}}),d=p(null),v=p(!1),j=Ke(e,"size"),re=p(e.defaultSize);(g=e.watchProps)!=null&&g.includes("defaultSize")&&ea(()=>re.value=e.defaultSize);const le=D=>{const V=e["onUpdate:size"];e.onUpdateSize&&Ve(e.onUpdateSize,D),V&&Ve(V,D),re.value=D},_=wt(j,re),Y=K(()=>{const D=_.value;if(typeof D=="string")return{flex:`0 0 ${D}`};if(typeof D=="number"){const V=D*100;return{flex:`0 0 calc(${V}% - ${e.resizeTriggerSize*V/100}px)`}}}),ne=K(()=>e.direction==="horizontal"?{width:`${e.resizeTriggerSize}px`,height:"100%"}:{width:"100%",height:`${e.resizeTriggerSize}px`}),ie=K(()=>{const D=e.direction==="horizontal";return{width:D?`${e.resizeTriggerSize}px`:"",height:D?"":`${e.resizeTriggerSize}px`,cursor:e.direction==="horizontal"?"col-resize":"row-resize"}});let H=0;const q=D=>{D.preventDefault(),v.value=!0,e.onDragStart&&e.onDragStart(D);const V="mousemove",X="mouseup",ce=de=>{U(de),e.onDragMove&&e.onDragMove(de)},J=()=>{Ue(V,document,ce),Ue(X,document,J),v.value=!1,e.onDragEnd&&e.onDragEnd(D),document.body.style.cursor=""};document.body.style.cursor=ie.value.cursor,Le(V,document,ce),Le(X,document,J);const Q=d.value;if(Q){const de=Q.getBoundingClientRect();e.direction==="horizontal"?H=D.clientX-de.left:H=de.top-D.clientY}U(D)};function U(D){var me,ye;const V=(ye=(me=d.value)==null?void 0:me.parentElement)==null?void 0:ye.getBoundingClientRect();if(!V)return;const{direction:X}=e,ce=V.width-e.resizeTriggerSize,J=V.height-e.resizeTriggerSize,Q=X==="horizontal"?ce:J,de=X==="horizontal"?D.clientX-V.left-H:D.clientY-V.top+H,{min:ue,max:he}=e,pe=typeof ue=="string"?rt(ue):ue*Q,Se=typeof he=="string"?rt(he):he*Q;let ve=de;ve=Math.max(ve,pe),ve=Math.min(ve,Se,Q),typeof _.value=="string"?le(`${ve}px`):le(ve/Q)}const F=f?Ze("split",void 0,i,e):void 0;return{themeClass:F==null?void 0:F.themeClass,onRender:F==null?void 0:F.onRender,cssVars:f?void 0:i,resizeTriggerElRef:d,isDragging:v,mergedClsPrefix:m,resizeTriggerWrapperStyle:ie,resizeTriggerStyle:ne,handleMouseDown:q,firstPaneStyle:Y}},render(){var e;return(e=this.onRender)==null||e.call(this),h(),A("div",{class:E([`${this.mergedClsPrefix}-split`,`${this.mergedClsPrefix}-split--${this.direction}`,this.themeClass]),style:ae(this.cssVars)},[k("div",{class:E([`${this.mergedClsPrefix}-split-pane-1`,this.pane1Class]),style:ae([this.firstPaneStyle,this.pane1Style])},[L(()=>{var m,f;return(f=(m=this.$slots)[1])==null?void 0:f.call(m)})],6),L(()=>!this.disabled&&(h(),A("div",{ref:"resizeTriggerElRef",class:E(`${this.mergedClsPrefix}-split__resize-trigger-wrapper`),style:ae(this.resizeTriggerWrapperStyle),onMousedown:this.handleMouseDown},[L(()=>st(this.$slots["resize-trigger"],()=>[(h(),A("div",{style:ae(this.resizeTriggerStyle),class:E([`${this.mergedClsPrefix}-split__resize-trigger`,this.isDragging&&`${this.mergedClsPrefix}-split__resize-trigger--hover`])},null,6))]))],46,Fa))),k("div",{class:E([`${this.mergedClsPrefix}-split-pane-2`,this.pane2Class]),style:ae(this.pane2Style)},[L(()=>{var m,f;return(f=(m=this.$slots)[2])==null?void 0:f.call(m)})],6)],6)}});const Ua={class:"inline-block",viewBox:"0 0 24 24",width:"1em",height:"1em"};function Wa(e,m){return h(),A("svg",Ua,m[0]||(m[0]=[k("path",{fill:"currentColor",d:"M17 9.17a1 1 0 0 0-1.41 0L12 12.71L8.46 9.17a1 1 0 0 0-1.41 0a1 1 0 0 0 0 1.42l4.24 4.24a1 1 0 0 0 1.42 0L17 10.59a1 1 0 0 0 0-1.42"},null,-1)]))}const ja=ta({name:"uil-angle-down",render:Wa}),Ya={class:"flex-col-stretch gap-16px overflow-hidden lt-sm:overflow-auto h-100vh"},Ha={class:"custom-header"},Xa={class:"font-size-18px font-bold"},Ka={class:"font-size-18px font-bold"},Ga={key:0},qa={class:"flex-col"},Ja={class:"flex items-center mb-5px"},Qa={key:1},Za={class:"flex items-center"},en={class:"flex h-100%",style:{"flex-direction":"column"}},tn={class:"flex"},an={class:"flex items-center"},nn={class:"flex items-center"},on={class:"cursor-pointer"},ln=je({name:"channeldetection",__name:"index",setup(e){const m=p({0:s("page.channelDetection.level.simple"),1:s("page.channelDetection.level.standard"),2:s("page.channelDetection.level.detailed")}),f=p(!0),b=p([]),i=p(null),d=p([{title:s("page.channelDetection.column.time"),key:"time",width:240,render(o){return it(2,o.time)}},{title:s("page.channelDetection.column.type"),key:"data_type",width:120,render(o){return o.data_type==0?s("page.channelDetection.dataType.send"):o.data_type==1?s("page.channelDetection.dataType.receive"):o.data_type==2?s("page.channelDetection.dataType.info"):o.data_type==3?s("page.channelDetection.dataType.warn"):s("page.channelDetection.dataType.error")}},{title:s("page.channelDetection.column.length"),key:"data_len",width:120},{title:s("page.channelDetection.column.content"),key:"data_buf",render(o){return I("div",{innerHTML:o.data_buf},null)}}]),v=aa({prjName:"",sn:"",gwDesc:"",gwLastTime:""}),j=p(""),re=async()=>{var R;await de(),ve();const{prjName:o,sn:l,gwDesc:y,statu:r,gwLastTime:w}=W.get("gateInfo");v.prjName=o,v.sn=l,v.gwDesc=y,v.statu=r,v.gwLastTime=w,ue.value=!1;const T=(R=W.get("channelCheckedRowKeys"))==null?void 0:R[0];T&&(De.value=[T],ee.value.chlId=T,j.value=await Y(T)),U=setInterval(async()=>{var N,$,B;if(W.get("offLineStatus"+((N=W.get("gateInfo"))==null?void 0:N.sn))==!0&&!ue.value){const{data:P,error:t}=await ha({gwSn:($=W.get("gateInfo"))==null?void 0:$.sn,lineStatus:2});t||((B=window.$message)==null||B.success(s("page.channelDetection.gatewayOffline")),_())}},1e3),xe(),q(),F(),Ce()},le=()=>{var o,l,y,r,w;(o=we.value)==null||o.close(),(l=ze.value)==null||l.close(),(y=ie.value)==null||y.close(),(r=Se.value)==null||r.close(),(w=me.value)==null||w.close(),U&&(clearInterval(U),U=null)};bt(()=>{re()});const _=async()=>{ue.value=!0;const{data:o}=await ft({gwsn:v.sn});v.statu=o.status,v.gwLastTime=o.lastTime},Y=async o=>{const l=Q.value.find(y=>{if(y.key==o)return y});return l==null?void 0:l.protocol};na(()=>{le()});let ne=!1;oa(()=>{ne&&(ne=!1,re())}),la(()=>{ne=!0,le()});const ie=p(null),H=o=>{var N,$,B,P;let l={chlid:ee.value.chlId,gwsn:(N=W.get("gateInfo"))==null?void 0:N.sn,command:"0",wait:"0",packetLen:"0",type:"1",buff:""};switch(o){case"generalCall":l.command=j.value=="{348E12D3-308A-40da-B1AA-489F326C5695}"?"1":"0";break;case"timeSync":l.command=j.value=="{348E12D3-308A-40da-B1AA-489F326C5695}"?"1":"0";break;case"testFrame":l.command=j.value=="{348E12D3-308A-40da-B1AA-489F326C5695}"?"1":"0";break}let y=JSON.stringify(l);if(($=ie.value)==null||$.close(),!Xe("socketNine:setTT:websocket")){(B=window.$message)==null||B.destroyAll(),(P=window.$message)==null||P.warning(s("page.channelDetection.noCommandPermission"));return}const r=new Ae;let w="";r.appendAsciiStr(Ie),w=r.end();const T=new Date().getTime(),R=new Be(Pe+`/socketNine/setTT/${va(y)}/${w}/${T}?token=${Oe()}`,{maxReconnectAttempts:3,heartbeatInterval:1e3*30});ie.value=R,R.connect(),R.onclose(()=>{}),R.onerror(()=>{}),R.onopen(()=>{}),R.onmessage(t=>{var c,z,S,fe,te,Z,ge,Re,Ne;if(console.log(t,"setTTdo接受数据"),!_e(t.data))return;const a=JSON.parse(t.data);ie.value&&(ie.value.close(),ie.value=null);const n=(c=a==null?void 0:a.res_content)==null?void 0:c.command;if(n===void 0){(z=window.$message)==null||z.error(s("page.channelDetection.responseError"));return}switch(o){case"generalCall":n===1||n===0?(S=window.$message)==null||S.success(s("page.channelDetection.generalCallSuccess")):(fe=window.$message)==null||fe.error(s("page.channelDetection.generalCallFail"));break;case"timeSync":n===2||n===0?(te=window.$message)==null||te.success(s("page.channelDetection.timeSyncSuccess")):(Z=window.$message)==null||Z.error(s("page.channelDetection.timeSyncFail"));break;case"testFrame":n===3||n===0?(ge=window.$message)==null||ge.success(s("page.channelDetection.testFrameSuccess")):(Re=window.$message)==null||Re.error(s("page.channelDetection.testFrameFail"));break;default:(Ne=window.$message)==null||Ne.warning(s("page.channelDetection.unknownCommand"));break}})},q=async()=>{var y,r,w,T;const{data:o,error:l}=await ft({gwsn:v.sn});l?(v.statu=2,(w=window.$message)==null||w.destroyAll(),(T=window.$message)==null||T.error(s("page.channelDetection.gatewayOffline"))):(v.statu=o.status,v.gwLastTime=o.lastTime,W.set("offLineStatus"+((y=W.get("gateInfo"))==null?void 0:y.sn),o.status==1?"":!0),o.status==2&&((r=window.$message)==null||r.error(s("page.channelDetection.gatewayOffline"))))};let U=null;const F=()=>{U||(U=setInterval(()=>{q()},1e3*60))},g=p({acceptColor:"#d6f0f0",sendOutColor:"#ffe3bf",infoColor:"#f4f4f5",warningColor:"#fdf6ec",errorColor:"#fee7e7",acceptNums:0,sendOutNums:0,infoNums:0,errorNums:0,warningNums:0}),D=[{label:s("page.channelDetection.dataType.info"),key:0},{label:s("page.channelDetection.dataType.warn"),key:1},{label:s("page.channelDetection.dataType.error"),key:2}],V=o=>ht(at,{value:o.key==0?g.value.infoNums:o.key==1?g.value.warningNums:g.value.errorNums},{default:()=>ht("div",{class:"c-#676d71 w-50px h-32px flex items-center justify-center",style:{backgroundColor:o.key==0?g.value.infoColor:o.key==1?g.value.warningColor:g.value.errorColor,borderRadius:"4px"}},{default:()=>o.label})}),X=o=>({style:{minHeight:"50px",background:o.data_type==0?g.value.sendOutColor:o.data_type==1?g.value.acceptColor:o.data_type==2?g.value.infoColor:o.data_type==3?g.value.warningColor:g.value.errorColor}}),ce=p(),J=p(),Q=p([]),de=async()=>{var y;const{data:o,error:l}=await ma({sn:(y=W.get("gateInfo"))==null?void 0:y.sn,page:1,limit:200});l||(ce.value=[],J.value=[],Q.value=[],o.list.forEach(r=>{Q.value.push({...r,label:r.name,value:r.cid}),r.type==0?ce.value.push({...r,label:r.name,value:r.cid}):J.value.push({...r,label:r.name,value:r.cid})}))},ue=p(!1),he=p(!1),pe=p(!1),Se=p(null),ve=async()=>{var w,T,R;(w=Se.value)==null||w.close();const o=new Ae;let l="";o.appendAsciiStr(Ie+((T=W.get("gateInfo"))==null?void 0:T.sn)),l=o.end();const y=new Date().getTime(),r=new Be(Pe+`/heart/${(R=W.get("gateInfo"))==null?void 0:R.sn}/${l}/${y}?token=${Oe()}`,{maxReconnectAttempts:3,heartbeatInterval:1e3*30});Se.value=r,r.connect(),r.onclose(()=>{}),r.onerror(()=>{}),r.onopen(()=>{}),r.onmessage(N=>{var $,B,P;if(console.log(N.data),N.data=="连接成功"||N.data=="connect success")return!1;if(N.data==1)return W.set("offLineStatus"+(($=W.get("gateInfo"))==null?void 0:$.sn),""),(B=window.$message)==null||B.success(s("page.channelDetection.gatewayOnline")),ue.value=!1,he.value||ye(),q();if(N.data==0)return W.set("offLineStatus"+((P=W.get("gateInfo"))==null?void 0:P.sn),""),ue.value=!1,he.value||ye(),q()})},me=p(null),ye=()=>{var T,R,N,$,B;if((T=me.value)==null||T.close(),!Xe("socketFour:chlwatch:websocket")){(R=window.$message)==null||R.destroyAll(),(N=window.$message)==null||N.warning(s("page.channelDetection.noStartPermission"));return}const o=new Ae;let l="";o.appendAsciiStr(Ie+(($=W.get("gateInfo"))==null?void 0:$.sn)),l=o.end(),pe.value=!1;const y=new Date().getTime(),r=ee.value.level==0?"1":ee.value.level==1?"257":"65793";ee.value.start=1;const w=new Be(Pe+`/socketFour/chlwatch/${(B=W.get("gateInfo"))==null?void 0:B.sn}/1/${ee.value.chlId}/${r}/${l}/${y}?token=${Oe()}`,{maxReconnectAttempts:3,heartbeatInterval:1e3*30});me.value=w,w.connect(),w.onclose(()=>{}),w.onerror(()=>{}),w.onopen(()=>{}),w.onmessage(P=>{_e(P.data)})},be=p(null),He=()=>{var T,R,N,$,B;if((T=be.value)==null||T.close(),!Xe("socketFour:chlwatch:websocket")){(R=window.$message)==null||R.destroyAll(),(N=window.$message)==null||N.warning(s("page.channelDetection.noStartPermission"));return}const o=new Ae;let l="";o.appendAsciiStr(Ie+(($=W.get("gateInfo"))==null?void 0:$.sn)),l=o.end(),pe.value=!0;const y=new Date().getTime(),r=ee.value.level==0?"1":ee.value.level==1?"257":"65793";ee.value.start=1;const w=new Be(Pe+`/socketFour/chlwatch/${(B=W.get("gateInfo"))==null?void 0:B.sn}/0/${ee.value.chlId}/${r}/${l}/${y}?token=${Oe()}`,{maxReconnectAttempts:3,heartbeatInterval:1e3*30});be.value=w,w.connect(),w.onclose(()=>{}),w.onerror(()=>{}),w.onopen(()=>{}),w.onmessage(P=>{_e(P.data)})},ee=p({chlId:"",start:1,level:1}),we=p(null),$e=async()=>{var w,T,R,N;if((w=we.value)==null||w.close(),!Xe("channel:detection:select:websocket")){(T=window.$message)==null||T.destroyAll(),(R=window.$message)==null||R.warning(s("page.channelDetection.noChannelPermission"));return}g.value={...g.value,sendOutNums:0,acceptNums:0,infoNums:0,warningNums:0,errorNums:0};const o=new Ae;let l="";o.appendAsciiStr(Ie),l=o.end();const y=new Date().getTime();ee.value.start=1;const r=new Be(Pe+`/ChannelDetectionWebsocket/${(N=W.get("gateInfo"))==null?void 0:N.sn}LQ${ee.value.chlId}/${l}/${y}?token=${Oe()}`,{maxReconnectAttempts:3,heartbeatInterval:1e3*30});we.value=r,r.connect(),r.onclose(()=>{}),r.onerror(()=>{}),r.onopen(()=>{}),r.onmessage($=>{if(console.log($,"通道监测websocket接受数据"),!_e($.data))return;const B=JSON.parse($.data);if(b.value.push(...B.param),f.value&&i.value){const a=document.querySelector(".n-scrollbar-content"),n=a==null?void 0:a.scrollHeight;a&&We(()=>{i.value.scrollTo({top:n,behavior:"smooth"})})}g.value={...g.value,sendOutNums:0,acceptNums:0,infoNums:0,warningNums:0,errorNums:0};let P="      "+s("page.channelDetection.column.time")+"                  "+s("page.channelDetection.column.type")+"      "+s("page.channelDetection.column.length")+"          "+s("page.channelDetection.column.content")+`
`,t="";b.value.forEach(a=>{switch(a.data_type){case 0:g.value.sendOutNums+=1;break;case 1:g.value.acceptNums+=1;break;case 2:g.value.infoNums+=1;break;case 3:g.value.warningNums+=1;break;case 4:g.value.errorNums+=1;break}t+=it(2,a.time)+"           "+(a.data_type==0?s("page.channelDetection.dataType.send"):a.data_type==1?s("page.channelDetection.dataType.receive"):a.data_type==2?s("page.channelDetection.dataType.info"):a.data_type==3?s("page.channelDetection.dataType.warn"):s("page.channelDetection.dataType.error"))+"         "+a.data_len+"          "+a.data_buf+`
`}),i.value.content=P+t,b.value.length>=1e3&&(b.value=[])})},ze=p(null),Ce=async()=>{var w,T,R,N,$;if((w=ze.value)==null||w.close(),!Xe("socketsOne:getchlstatus:select:websocket")){(T=window.$message)==null||T.destroyAll(),(R=window.$message)==null||R.warning(s("page.channelDetection.noStatusPermission"));return}const o=new Ae;let l="";o.appendAsciiStr(Ie+((N=W.get("gateInfo"))==null?void 0:N.sn)),l=o.end();const y=new Date().getTime(),r=new Be(Pe+`/socketsOne/getchlstatus/${($=W.get("gateInfo"))==null?void 0:$.sn}/${l}/${y}?token=${Oe()}`,{maxReconnectAttempts:3,heartbeatInterval:1e3*30});ze.value=r,r.connect(),r.onclose(()=>{}),r.onerror(()=>{}),r.onopen(()=>{}),r.onmessage(B=>{let P=[],t=[];if(console.log(B,"通道状态websocket接受数据"),!_e(B.data))return!1;P=JSON.parse(B.data).res_content,Object.prototype.toString.call(P)=="[object Array]"&&P.forEach(a=>{a.chl_id!=1&&t.push(a)}),t.length>0&&ce.value.length>0&&t.forEach(a=>{ce.value.forEach(n=>{a.chl_id==n.cid&&(n.status=a.chl_status)})}),t.length>0&&J.value.length>0&&t.forEach(a=>{J.value.forEach(n=>{a.chl_id==n.cid&&(n.status=a.chl_status)})})})},De=p([]),Ge=async o=>{if(He(),setTimeout(()=>{be.value&&(be.value.close(),be.value=null)},500),!o||o.length===0)return;const l=o[o.length-1];De.value=[l],ee.value.chlId=l,b.value=[],j.value=await Y(l),he.value=!0,pe.value=!0,xe()},xe=wa(()=>{pe.value=!1,$e(),ye()},500),qe=()=>{pe.value=!0,he.value=!0,He(),setTimeout(()=>{be.value&&(be.value.close(),be.value=null)},500),we.value&&(we.value.close(),we.value=null),me.value&&(me.value.close(),me.value=null)},et=o=>{he.value?xe():($e(),ye())},Te=()=>{b.value=[],g.value={...g.value,sendOutNums:0,acceptNums:0,infoNums:0,warningNums:0,errorNums:0},i.value.content=""},tt=()=>{let o=i.value.content?i.value.content+"":i.value.content,l=new ga(".Btn",{text:function(){return o}});l.on("success",y=>{var r;(r=window.$message)==null||r.success(s("page.channelDetection.copySuccess")),l.destroy()}),l.on("error",y=>{var r;(r=window.$message)==null||r.error(s("page.channelDetection.copyFail")),l.destroy()})},_e=o=>{try{return JSON.parse(o),!0}catch{return!1}};return(o,l)=>{const y=ra,r=ct,w=fa,T=ua,R=ct,N=Pa,$=ca,B=ja,P=da,t=ia,a=ba,n=La;return h(),A("div",Ya,[k("div",Ha,[I(r,{align:"center"},{default:O(()=>[k("div",null,[oe(C(x(s)("page.channelDetection.project"))+"：",1),k("span",Xa,C(v.prjName),1)]),k("div",null,[oe(C(x(s)("page.channelDetection.gateway"))+"：",1),k("span",Ka,C(v.sn)+C(v.gwDesc?`(${v.gwDesc})`:""),1)]),k("div",null,[oe(C(x(s)("page.channelDetection.activeTime"))+"：",1),k("span",{class:sa([v.statu==2?"c-#fadb14":"","font-size-18px font-bold"])},C(v.gwLastTime),3)]),k("div",null,[oe(C(x(s)("page.channelDetection.status"))+"：",1),k("span",{class:"font-size-18px font-bold",style:ae({color:v.statu==1?"#52c41a":(v.statu==2,"#fadb14")})},C(v.statu==1?x(s)("common.deviceOnlineStatusObj.online"):v.statu==2?x(s)("common.deviceOnlineStatusObj.offline"):x(s)("page.channelDetection.unknown")),5)]),I(y,{class:"font-size-28px cursor-pointer",onClick:q})]),_:1})]),I(t,{bordered:!1,size:"small",class:"sm:flex-1-hidden card-wrapper",style:{height:"calc(100vh - 100px)"}},{default:O(()=>[I(n,{direction:"horizontal",class:"sm:h-full","default-size":.15,max:.35,min:.1,"resize-trigger-size":6},{1:O(()=>{var c,z;return[((c=ce.value)==null?void 0:c.length)>0?(h(),A("div",Ga,[k("div",null,C(x(s)("page.channelDetection.collectChannel")),1),I(T,{value:De.value,"onUpdate:value":Ge},{default:O(()=>[k("div",qa,[(h(!0),A(Fe,null,ut(ce.value,S=>(h(),se(w,{key:S.cid,value:S.cid},{default:O(()=>[k("div",Ja,[k("span",null,C(S.name),1),k("span",{style:ae({width:"12px",marginLeft:"8px",height:"12px",borderRadius:"50%",backgroundColor:S.hasOwnProperty("status")&&S.status==1?"#00b42a":S.status==2?"#ff0000":"#ccc",color:"#ff0000",lineHeight:"12px",textAlign:"center",fontSize:"16px",display:"inline-block"})},C(S.valid==1?"":S.valid==2?"×":""),5)])]),_:2},1032,["value"]))),128))])]),_:1},8,["value"])])):dt("",!0),((z=J.value)==null?void 0:z.length)>0?(h(),A("div",Qa,[k("div",null,C(x(s)("page.channelDetection.forwardChannel")),1),I(T,{value:De.value,"onUpdate:value":Ge},{default:O(()=>[I(r,{"item-style":"display: flex;"},{default:O(()=>[(h(!0),A(Fe,null,ut(J.value,S=>(h(),se(w,{key:S.cid,value:S.cid},{default:O(()=>[k("div",Za,[k("span",null,C(S.name),1),k("span",{style:ae({marginLeft:"8px",width:"12px",height:"12px",borderRadius:"50%",backgroundColor:S.hasOwnProperty("status")&&S.status==1?"#00b42a":S.status==2?"#ff0000":"#ccc",color:"#ff0000",lineHeight:"12px",textAlign:"center",fontSize:"16px",display:"inline-block"})},C(S.chlValid==1?"":S.chlValid==2?"×":""),5)])]),_:2},1032,["value"]))),128))]),_:1})]),_:1},8,["value"])])):dt("",!0)]}),2:O(()=>[k("div",en,[I(t,{bordered:!1,size:"small",class:"card-wrapper",style:{"min-height":"60px"}},{header:O(()=>[I(R,{align:"center",wrap:"",justify:"start",class:"lt-sm:w-200px"},{default:O(()=>[pe.value?(h(),se(x(ke),{key:1,onClick:x(xe)},{default:O(()=>[oe(C(x(s)("page.channelDetection.startMonitor")),1)]),_:1},8,["onClick"])):(h(),se(x(ke),{key:0,onClick:qe},{default:O(()=>[oe(C(x(s)("page.channelDetection.stopMonitor")),1)]),_:1})),f.value?(h(),se(x(ke),{key:3,onClick:l[1]||(l[1]=c=>f.value=!f.value)},{default:O(()=>l[9]||(l[9]=[oe(C("停止滚屏"))])),_:1,__:[9]})):(h(),se(x(ke),{key:2,onClick:l[0]||(l[0]=c=>f.value=!f.value)},{default:O(()=>l[8]||(l[8]=[oe(C("开启滚屏"))])),_:1,__:[8]})),I(x(ke),{onClick:Te},{default:O(()=>[oe(C(x(s)("page.channelDetection.clearList")),1)]),_:1}),I(x(ke),{onClick:tt,class:"Btn"},{default:O(()=>[oe(C(x(s)("page.channelDetection.copyAll")),1)]),_:1}),I(x(ke),{onClick:l[2]||(l[2]=c=>H("generalCall")),class:"Btn"},{default:O(()=>[oe(C(x(s)("page.channelDetection.generalCall")),1)]),_:1}),I(x(ke),{onClick:l[3]||(l[3]=c=>H("timeSync")),class:"Btn"},{default:O(()=>[oe(C(x(s)("page.channelDetection.timeSync")),1)]),_:1}),I(x(ke),{onClick:l[4]||(l[4]=c=>H("testFrame")),class:"Btn"},{default:O(()=>[oe(C(x(s)("page.channelDetection.testFrame")),1)]),_:1})]),_:1})]),"header-extra":O(()=>[I(R,{align:"center",wrap:"",justify:"end",class:"lt-sm:w-200px"},{default:O(()=>[k("div",tn,[k("span",null,C(x(s)("page.channelDetection.monitorLevel")),1),I(N,{value:ee.value.level,"onUpdate:value":[l[5]||(l[5]=c=>ee.value.level=c),et],step:1,marks:m.value,min:0,max:2,style:{margin:"0 10px",width:"170px !important"}},null,8,["value","marks"])]),k("div",an,[oe(C(x(s)("page.channelDetection.sendPacketColor"))+" ",1),I($,{class:"w-24px h-24px ml-5px",swatches:["#ffe3bf","#d6f0f0"],value:g.value.sendOutColor,"onUpdate:value":l[6]||(l[6]=c=>g.value.sendOutColor=c)},null,8,["value"])]),k("div",nn,[oe(C(x(s)("page.channelDetection.receivePacketColor"))+" ",1),I($,{class:"w-24px h-24px ml-5px",swatches:["#ffe3bf","#d6f0f0"],value:g.value.acceptColor,"onUpdate:value":l[7]||(l[7]=c=>g.value.acceptColor=c)},null,8,["value"])]),I(x(at),{value:g.value.sendOutNums},{default:O(()=>[k("div",{style:ae({background:g.value.sendOutColor}),class:"c-#676d71 w-50px h-32px flex items-center justify-center"},C(x(s)("page.channelDetection.send")),5)]),_:1},8,["value"]),I(x(at),{value:g.value.acceptNums},{default:O(()=>[k("div",{style:ae({background:g.value.acceptColor}),class:"c-#676d71 w-50px h-32px flex items-center justify-center"},C(x(s)("page.channelDetection.receive")),5)]),_:1},8,["value"]),I(P,{trigger:"click",options:D,"render-label":V},{default:O(()=>[k("span",on,[oe(C(x(s)("page.channelDetection.otherType"))+" ",1),I(B,{class:"font-size-20px"})])]),_:1})]),_:1})]),_:1}),I(a,{columns:d.value,ref_key:"tableRef",ref:i,data:b.value,size:"small",remote:"",style:{height:"600px"},"row-key":c=>c.id,"flex-height":!0,"scroll-x":"",class:"sm:h-full flex-1 pl-16px","row-props":X},null,8,["columns","data","row-key"])])]),_:1})]),_:1})])}}}),vn=pa(ln,[["__scopeId","data-v-5c92fb6e"]]);export{vn as default};
