var e=(...e)=>new Set([].concat(...e.map(e=>[...e]))),t=e(),n=e(),r=Symbol(),i=class{constructor(){this._m=new Map}emit(e,...t){for(let n of[...this._m.get(e)??[]])n(...t)}off(e,t){let n=this._m.get(e);n&&(n.delete(t),n.size||this._m.delete(e))}on(t,n){return(this._m.get(t)??this._m.set(t,e()).get(t)).add(n),()=>this.off(t,n)}},a=new i,o=(e,t,...n)=>{var i,o;a.emit(t,e,...n),(i=e[r])==null||i.events.emit(t,...n),(o=e[`on${t[0].toUpperCase()}${t.slice(1)}`])==null||o.call(e,...n)},s=Object,c=e=>JSON.stringify(e),l=e=>e.replace(/-(\p{Ll})/gu,e=>e[1].toUpperCase()),u=e=>e.replace(/\p{Lu}/gu,e=>`-${e[0]}`.toLowerCase()),d=e=>u(e.replace(/^\p{Lu}/gu,e=>e.toLowerCase())),f=e=>`${e??``}`,p=e=>typeof e==`string`,m=e=>typeof e==`function`,h=(e,t)=>e.getAttribute(t),g=(e,t)=>s.prototype.hasOwnProperty.call(e,t),_=(e,t,n)=>{n===!0&&(n=``),p(n)?e.setAttribute(t,n):e.removeAttribute(t)},v=e=>m(e?.[Symbol.iterator])?(m(e.entries)?e:[...e]).entries():s.entries(e||{}),y=e=>e.nodeName==`TEMPLATE`,b=typeof window<`u`?window:globalThis,x=b.document,S=e=>e.cloneNode(!0),ee=e=>x.createElement(e),te=e=>x.createTextNode(e),C=e=>x.createComment(e),w=()=>x.createDocumentFragment(),ne=()=>ee(`template`),re=(e,t)=>x.createTreeWalker(e,t),ie=e=>{let t=x.implementation.createHTMLDocument(``),n=t.createElement(`style`);return n.textContent=e,t.body.append(n),n.sheet.cssRules||[]},T=(e,t,n)=>e.classList.toggle(t,n),E=()=>{let e=new WeakMap;return(t,n)=>(n?e.set(t,n):e).get(t)},D=E(),ae=e=>{for(let t of s.values(D(e)||{}))t.clear()},O=(t,n,r)=>{let i=D(t)||D(t,{}),a=i[n];if(!a){a=i[n]=e();let r=t,o;for(;r&&!(o=s.getOwnPropertyDescriptor(r,n));)r=s.getPrototypeOf(r);let c=o?.get,l=o?.set,u=c?void 0:t[n],d=function(){return c?c.call(this):u};s.defineProperty(t,n,{configurable:!0,get:d,set(e){let t=d.call(this);if(!s.is(e,t)){l?l.call(this,e):c||(u=e);for(let n of[...a])a.has(n)&&n(e,t)}}})}return a.add(r),()=>a.delete(r)},oe=(e,t,n)=>{let i=e[r]?.events,a=()=>{n();for(let e of o)e?.()},o=[i?.on(`unlink`,e=>{e.contains(t)&&a()}),i?.on(`destroy`,a)]},k=(e,t,n,i,a)=>{for(let o of i){let i=se(e,a,o);if(!(o in i)&&o in b)continue;let s=O(i,o,n),c=e[r]?.events.on(`update`,n);oe(e,t,()=>{s(),c?.()})}},se=(e,t,n)=>g(t,n)?t:g(t,r)?e:se(e,s.getPrototypeOf(t),n),A=E(),j=e=>{let t=A(e);if(e){let n=e.parentNode;for(;!t&&n;)t=A(n),n=n.parentNode}return t||A(x.body)||A(x.body,{[r]:!0})},M=(e,t)=>A(t,s.create(e)),ce=e=>{let t=Error(e);throw console.error(t),t},N=``,P=0,F=0,I=!1,le={b:`\b`,f:`\f`,n:`
`,r:`\r`,t:`	`,v:`\v`},ue={"-":e=>t=>[-e(t)[0]],"!":e=>t=>[!e(t)[0]],"~":e=>t=>[~e(t)[0]],"+":e=>t=>[+e(t)[0]],typeof:e=>t=>[typeof e(t)[0]]},de={"||":[3,(e,t)=>n=>[e(n)[0]||t(n)[0]]],"??":[3,(e,t)=>n=>[e(n)[0]??t(n)[0]]],"&&":[4,(e,t)=>n=>[e(n)[0]&&t(n)[0]]],"|":[5,(e,t)=>n=>[e(n)[0]|t(n)[0]]],"^":[6,(e,t)=>n=>[e(n)[0]^t(n)[0]]],"&":[7,(e,t)=>n=>[e(n)[0]&t(n)[0]]],"===":[8,(e,t)=>n=>[e(n)[0]===t(n)[0]]],"==":[8,(e,t)=>n=>[e(n)[0]==t(n)[0]]],"!==":[8,(e,t)=>n=>[e(n)[0]!==t(n)[0]]],"!=":[8,(e,t)=>n=>[e(n)[0]!=t(n)[0]]],"<<":[10,(e,t)=>n=>[e(n)[0]<<t(n)[0]]],">>>":[10,(e,t)=>n=>[e(n)[0]>>>t(n)[0]]],">>":[10,(e,t)=>n=>[e(n)[0]>>t(n)[0]]],"<=":[9,(e,t)=>n=>[e(n)[0]<=t(n)[0]]],"<":[9,(e,t)=>n=>[e(n)[0]<t(n)[0]]],">=":[9,(e,t)=>n=>[e(n)[0]>=t(n)[0]]],">":[9,(e,t)=>n=>[e(n)[0]>t(n)[0]]],instanceof:[9,(e,t)=>n=>[e(n)[0]instanceof t(n)[0]]],in:[9,(e,t)=>n=>[e(n)[0]in t(n)[0]]],"+":[11,(e,t)=>n=>[e(n)[0]+t(n)[0]]],"-":[11,(e,t)=>n=>[e(n)[0]-t(n)[0]]],"**":[13,(e,t)=>n=>[e(n)[0]**t(n)[0]],1],"*":[12,(e,t)=>n=>[e(n)[0]*t(n)[0]]],"/":[12,(e,t)=>n=>[e(n)[0]/t(n)[0]]],"%":[12,(e,t)=>n=>[e(n)[0]%t(n)[0]]]},et={true:!0,false:!1,null:null,undefined:void 0},L=()=>[()=>[],e()],tt=e=>{N=e,P=-1,U(1);let t=L();try{I&&(t=W()||H()),I&&(t=L(),H())}catch{}return[(...e)=>t[0](new Proxy({},{get(t,n){for(let t of e)if(n in t)return[t[n],t];return[b[n],b]}}))[0],t[1]]},R=(e=1)=>{P+=e,F=N.charCodeAt(P),I=F>=0},z=()=>N.charAt(P),B=(e=F)=>e>47&&e<58,V=(e=F)=>e>64&&e<91||e>96&&e<123||e>127||e==36||e==95,nt=e=>V(e)||B(e),H=()=>{ce(`Parse error at index ${P}: ${N}`)},U=(e=0)=>{for(e&&R(e);F==32||F==9||F==10||F==13;)R()},W=()=>{let t=rt();if(t&&F==63){U(1);let n=W()||H();F!=58&&H(),U(1);let r=W()||H();return[e=>t[0](e)[0]?n[0](e):r[0](e),e(t[1],n[1],r[1])]}return t},rt=()=>{let t=()=>{let t=i.pop(),n=i.pop(),r=i.pop();i.push([n[1](r[0],t[0]),e(r[1],t[1])])},n=K();if(!n)return n;let r=G(de);if(!r)return n;let i=[n,r,K()||H()],a=e=>e[2]^r[0]<=e[0];for(;r=G(de);){for(;i.length>2&&a(i[i.length-2]);)t();i.push(r,K()||H())}for(;i.length>1;)t();return i[0]},G=e=>{for(let t of s.keys(e))if(N.substr(P,t.length)==t&&(!V()||!nt(N.charCodeAt(P+t.length))))return U(t.length),e[t]},K=()=>{let t;if(B()||F==46)return at();if(F==40)U(1),t=W()||H(),F!=41&&H(),U(1);else if(F==34||F==39){let n=ot();t=[()=>[n],e()]}else if(F===91)U(1),t=st(93,!0);else if(F===123)t=ct();else{let n=G(ue);if(n){let e=K()||H();return[n(e[0]),e[1]]}let r=q();t=r in et?[()=>[et[r]],e()]:[e=>e[r],e([r])]}return it(t)},it=t=>{let n=[],r=t[1];for(;F==46||F==91||F==40||F==63;){let t;if(F==63){if(N[P+1]!=`.`||B(N.charCodeAt(P+2)))break;n.push(0),t=!0,U(2)}if(F==91){U(1);let t=W()||H();n.push((e,n)=>[e[0][t[0](n)[0]],e[0]]),r=e(r,t[1]),F!==93&&H(),U(1)}else if(F==40){U(1);let t=st(41);n.push((e,n)=>[e[0].apply(e[1],t[0](n)[0])]),r=e(r,t[1])}else{t||U(1);let e=q();n.push(t=>[t[0][e],t[0]])}U()}return[e=>{let r=t[0](e);for(let t of n)if(t)r=t(r,e);else if(r[0]==null)return[];return r},r]},at=()=>{let t=``;for(;B();)t+=z(),R();if(F==46)for(t+=`.`,R();B();)t+=z(),R();if(F==101||F==69){t+=z(),R(),(F==43||F==45)&&(t+=z(),R()),B()||H();do t+=z(),R();while(B())}(V()||F==46||t==`.`)&&H(),U();let n=parseFloat(t);return[()=>[n],e()]},ot=()=>{let e=``,t=F;for(R();I&&F!=t;){if(F==92){R();let t=z();e+=le[t]||t}else e+=z();R()}return I||H(),U(1),e},q=()=>{let e=P;for(V()||H(),R();I&&nt();)R();let t=N.slice(e,P);return U(),t},st=(t,n)=>{let r=[];for(;F!==t;)I||H(),r.push(n&&F==44?L():W()),F==44?U(1):F!==t&&H();return U(1),[e=>[r.map(t=>t[0](e)[0])],e(...r.map(e=>e[1]))]},ct=()=>{U(1);let t=[];for(;F!==125;){let n,r;I||H(),B()||F==46?r=at():F==34||F==39?n=ot():F==91?(U(1),r=W(),F!=93&&H(),U(1)):n=q(),n&&(r=[()=>[n],e()]),F==58?(U(1),t.push([r,W()])):n?t.push([r,[e=>[e[n][0]],e([n])]]):H(),F==44?U(1):F!==125&&H()}return U(1),[e=>{let n={};for(let[r,i]of t)n[r[0](e)[0]]=i[0](e)[0];return[n]},e(...t.map(e=>e[0][1]),...t.map(e=>e[1][1]))]},J=e=>{let t=new Map;return n=>t.has(n)?t.get(n):t.set(n,e(n)).get(n)},lt=t=>{let n=t.split(/{{(.*?)}}/s);if(n.length<2)return null;let r=[],i=!1,a=e();for(let t of n){if(i){let n=Y.js(t);r.push(n[0]),a=e(a,n[1])}else r.push(t);i=!i}return[r,a]},ut=e=>e?[(...t)=>e[0].map(e=>f(m(e)?e(...t):e)).join(``),e[1]]:null,Y={attr:J(e=>{let t=lt(e),n=t?.[0];return n?.length==3&&n[0]==``&&n[2]==``?[(...e)=>{let t=n[1](...e)??!1;return t===!!t?t:f(t)},t[1]]:ut(t)}),js:J(tt),text:J(e=>ut(lt(e)))},dt=(e,t,n,r)=>{let i=Y.attr(n);if(i){let n=j(t),a=()=>{_(t,r,i[0](n,e))};k(e,t,a,i[1],n),a()}},en={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:(e,t)=>e.target!==t,outside:(e,t)=>t.contains(e.target),ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>e.button!==0,middle:e=>e.button!==1,right:e=>e.button!==2,exact:(e,t,n)=>[`ctrl`,`shift`,`alt`,`meta`].some(t=>e[`${t}Key`]&&!n.has(t))},tn=(t,n,r,i)=>{let[a,...o]=i.slice(1).split(`.`),c=l(a),u=s.create(j(n)),f=Y.js(r),p=e=>{u.$event=e,f[0](u,t)},m={},h=e(o),g=e=>h.has(e)&&(h.delete(e),1),v=n;for(let e of[`passive`,`capture`,`once`])g(e)&&(m[e]=!0);g(`window`)&&(v=b),(g(`document`)||h.has(`outside`))&&(v=x);let y=e=>{[...h].some(t=>(en[t]||(e=>{let n=e.key,r=t.match(/^code-(\d+)$/);return r?n!=String.fromCodePoint(+r[1]):(n==` `?`space`:d(n))!=t}))(e,n,h))||p(e)},S=e([c,a]);for(let e of S)v.addEventListener(e,y,m);oe(t,n,()=>{for(let e of S)v.removeEventListener(e,y,m)}),_(n,i)},nn=(e,t,n,r)=>{let i=Y.js(n),a=j(t),o=()=>{for(let[n,r]of v(i[0](a,e)))T(t,n,!!r)};k(e,t,o,i[1],a),o(),_(t,r)},X=(e,t,n)=>{if(e?.[r]){let r=e[t];r!==n&&(e[t]=n,o(e,`change`,t,r,n))}},rn=(e,t,n,r)=>{X(e,l(n),t),_(t,r)},an=(e,t,n,r)=>{let i=Y.js(n),a=l(r.slice(1)),o=j(t),s=()=>{let n=i[0](o,e);t[a]=n};k(e,t,s,i[1],o),s(),_(t,r)},on={"*for":(e,t,n,r)=>{let i=`key`,a=`value`,o,s=r.match(/^\s*(?:(?:(\S+)\s*,\s*)?(\S+)\s+of\s+)?(.+?)(?:\s+track\s+(.+?))?\s*$/);s&&(i=s[1]||i,a=s[2]||a,r=s[3],o=s[4]);let c=Y.js(r),l=o&&Y.js(o),u=j(t),d=new Map,f=()=>{let r=c[0](u,e)||[],o=d;d=new Map;let s=t;for(let[t,c]of v(r)){let r=l?l[0]({[i]:t,[a]:c},u,e):t,f=o.get(r);if(o.delete(r),f){let e=j(f);e[i]=t,e[a]=c,f!==s.nextSibling&&s.after(f)}else{f=S(n);let r=M(u,f);r[i]=t,r[a]=c,Q(e,f),s.after(f)}s=f,d.set(r,f)}let f=w();for(let e of o.values())f.appendChild(e);dn(e,f)};k(e,t,f,c[1],u),f()},"*if":(e,t,n,r)=>{let i=Y.js(r),a=j(t),o=null,s=()=>{i[0](a,e)?o||(o=S(n),M(a,o),Q(e,o),t.after(o)):o&&=(dn(e,o),o.remove(),null)};k(e,t,s,i[1],a),s()},"*repeat":(e,t,n,r)=>{let i=`index`,a=r.match(/^(.*\S+)\s+as\s+(\S+)$/);a&&(r=a[1],i=a[2]);let o=Y.js(r),s=j(t),c=[],l=()=>{let r=+o[0](s,e);for(;c.length>r;){let t=c.pop();dn(e,t),t.remove()}let a=c.length,l=c[c.length-1]||t;for(;c.length<r;){let t=S(n),r=M(s,t);r[i]=a++,Q(e,t),c.push(t),l.after(t),l=t}};k(e,t,l,o[1],s),l()}},Z={"":dt,"@":tn,"#class":nn,"#ref":rn,".":an},sn=(e,t)=>{for(let n of[...t.attributes]){let r=n.nodeName,i=r.charAt(0);(Z[r]||Z[i]||Z[``])?.(e,t,n.nodeValue||``,r)}},cn=(e,t,n)=>{let r=n.attributes;if(r){let i;for(let[e,t]of v(on)){let n=r.getNamedItem(e);n&&(i&&ce(`${i[0]} breaks ${e}`),i=[e,t,n.nodeValue||``])}if(i){let r=C(`${i[0]}=${c(i[2])}`);n.before(r),t.previousNode(),n.remove();let a=t.nextNode();return _(n,i[0]),i[1](e,r,n,i[2],i[0]),a?(t.previousNode(),1):2}}},ln=(e,t)=>{let n=Y.text(t.textContent||``);if(n){let r=j(t),i=()=>{t.nodeValue=n[0](r,e)};return k(e,t,i,n[1],r),i(),1}},Q=(e,t)=>{let n=w();n.append(t),un(e,n)},un=(e,t)=>{let n=re(t,133),r;for(;r=n.nextNode();){y(r)&&un(e,r.content);let t=r.nodeType;if(t==3)ln(e,r);else if(t==1){let t=cn(e,n,r);if(t==2)return;t||sn(e,r)}}},dn=(e,t)=>{o(e,`unlink`,t)},er=E(),tr=`DOMContentLoaded`,nr=(e,t,n)=>{let r=e.ownerDocument,i=()=>{let t=e;do if(t.nextSibling)return!0;while(t=t.parentNode)};if(t!=e||r.readyState!=`loading`||i())Promise.resolve().then(n);else{let t=rr(r,e,e=>{(e||i())&&(t(),n())})}},rr=(t,n,r)=>{let i=()=>{r(!0)};t.addEventListener(tr,i);let a=n.getRootNode(),o=er(a)||er(a,{s:e()}),s=()=>{r(!1)};return o.s.add(s),o.o||(o.o=new MutationObserver(()=>{for(let e of[...o.s])e()}),o.o.observe(a,{childList:!0,subtree:!0})),()=>{o.s.delete(s),t.removeEventListener(tr,i),o.s.size||(o.o.disconnect(),delete o.o)}},ir=(s,c,d)=>{let f=`fudgel_${s}`,m=or(c.style||``,s,f,c.useShadow);d||=class{};let v=ne(),b=e=>{let t=re(e.content,1),n;for(;n=t.nextNode();){y(n)&&b(n);let e=h(n,`class`);_(n,`class`,e?e+` `+f:f)}};v.innerHTML=c.template,b(v);let x=t=>e([...t||[]].map(l)),S={...c,attr:x(c.attr),cssClassName:f,prop:x(c.prop),style:m,tag:s,template:v.innerHTML};class C extends HTMLElement{attributeChangedCallback(e,t,n){X(this[r],l(e),n)}connectedCallback(){let e=S.useShadow?this.shadowRoot||this.attachShadow({mode:`open`}):this,t={...S,events:new i,host:this,root:e,tagName:s},a=new d(t);this[r]=a,a[r]=t,n.add(a),T(this,f,!0);for(let e of S.attr){let t=u(e),n=h(this,t);n!==null&&X(a,e,n),O(a,e,e=>{(p(e)||e==null||e===!!e)&&a[r]&&_(this,t,e)})}for(let e of S.prop)g(this,e)&&X(a,e,this[e]),O(this,e,t=>X(a,e,t)),O(a,e,t=>this[e]=t),this[e]=a[e];o(a,`init`),nr(this,e,()=>{if(a[r]){o(a,`parse`);let t=ne();t.innerHTML=S.template,un(a,t.content),e.innerHTML=``;let n=e.getRootNode();if(S.style&&!n.querySelector(`style.`+f)){let e=ee(`style`);T(e,f,!0),e.prepend(te(S.style)),(n.body||n).prepend(e)}e.append(t.content),o(a,`viewInit`)}})}disconnectedCallback(){let e=this[r];e&&(o(e,`destroy`),n.delete(e),ae(this),delete e[r],delete this[r])}}C.observedAttributes=[...S.attr].map(u);let w=[C,d,S];return a.emit(`component`,...w),customElements.get(s)||(customElements.define(s,C),t.add(w)),C},ar=(e,t,n,r)=>{let i=e,a=i.selectorText;if(a){let e=(a.match(/(?:\([^)]*\)|\[[^\]]*\]|[^,])+/g)||[]).map(e=>{let[,i,a=``]=e.trim().match(/^(.*?)(::[\w-]+(?:\([^)]*\))?)?$/),[,o,s=``,c]=i.match(/^:host(-context)?(?:\(([^)]*)\))?(.*)$/)||[],l=e=>`${e}.${n}${a}`;return c==null?r?l(i):`${t} ${l(i)}`:r?c.trim()?l(i):i+a:(o?`${s} ${t}`:t+s)+(c.trim()?l(c):a)}).join(`,`);i.selectorText=e,e!=a&&i.selectorText==a&&console.error(`Unable to scope selector: ${e}`),t=``}for(let i of e.cssRules??[])ar(i,t,n,r);return e.cssText},or=(e,t,n,r)=>[...ie(e)].map(e=>ar(e,t,n,r)).join(``);b.HTMLElement;var $=(e,...t)=>String.raw({raw:e},...t),sr=$;ir(`flyout-menu`,{style:$`
            .menu {
                background: black;
                color: white;
                right: 100%;
                padding: 8px;
                position: fixed;
                top: 0;
                transition-property: left, right;
                transition-duration: 0.5s;
                transition-timing-function: ease-in-out;
                width: 300px;
                max-width: calc(100% - 120px);
                border-right: #333 solid 1px;
                border-bottom: #333 solid 1px;
                box-sizing: border-box;
                interpolate-size: allow-keywords;
            }

            .menu.flyout {
                right: calc(100% - min(calc(100% - 120px), 300px));
            }

            @media screen and (min-width: 1280px) {
                .menu {
                    display: none;
                }
            }

            svg {
                fill: white;
            }

            .toggle {
                position: absolute;
                top: 0;
                left: 100%;
                display: block;
                background: black;
                padding: 8px;
                border-right: #333 solid 1px;
                border-bottom: #333 solid 1px;
            }

            /* scrollbar on the left */
            .scrollable {
                max-height: 100vh;
                overflow-y: auto;
                padding-left: 8px;
                box-sizing: border-box;
                direction: rtl
            }

            .scrollable::-webkit-scrollbar {
                width: 8px;
            }

            .scrollable::-webkit-scrollbar-thumb {
                background: #333;
                border-radius: 4px;
            }

            menu-items {
                direction: ltr;
            }
        `,template:sr`
            <div #ref="menu" class="unprintable menu">
                <a class="toggle" @click.stop.prevent="toggle()" href="#">
                    <svg
                        viewBox="0 0 100 100"
                        width="40"
                        height="40"
                        style="fill: white"
                    >
                        <rect
                            x="5"
                            y="14"
                            width="90"
                            height="16"
                            rx="10"
                        ></rect>
                        <rect
                            x="5"
                            y="42"
                            width="90"
                            height="16"
                            rx="10"
                        ></rect>
                        <rect
                            x="5"
                            y="70"
                            width="90"
                            height="16"
                            rx="10"
                        ></rect>
                    </svg>
                </a>

                <div class="scrollable">
                    <menu-items></menu-items>
                </div>
            </div>
        `},class{menu;toggle(){this.menu.classList.toggle(`flyout`)}}),ir(`menu-items`,{style:$`
            .top-image {
                max-width: 260px;
                width: 100%;
                padding: 1rem;
                box-sizing: border-box;
            }

            .site-name {
                font-size: 1.5rem;
                font-weight: bold;
                margin: 0.5rem 0;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .links {
                flex-direction: column;
                display: flex;
                gap: 0.5rem;
            }

            .item {
                flex-direction: column;
                display: flex;
                gap: 0.5rem;
            }

            .links a {
                color: #ddd;
                text-decoration: none;
            }

            .group-label {
                color: #fff;
                font-weight: bold;
            }

            .child {
                padding-left: 1rem;
            }

            .site-name a {
                color: white;
                text-decoration: none;
            }

            .bottom-wrapper {
                display: flex;
                justify-content: center;
            }

            .bottom-image {
                width: 60%;
                max-width: 140px;
                padding: 1rem;
                box-sizing: border-box;
            }
        `,template:sr`
            <a href="/"
                ><img
                    class="top-image"
                    src="/Images/metacycle-dark-background.webp"
                    alt="Metacycle"
            /></a>

            <div class="site-name"><a href="/">Metacyclopedia</a></div>

            <div class="links">
                <div class="item" *for="item of links">
                    <a *if="!item.children" href="{{item.href}}"
                        >{{item.text}}</a
                    >
                    <a
                        *if="item.children && item.href"
                        class="group-label"
                        href="{{item.href}}"
                        >{{item.text}}</a
                    >
                    <span *if="item.children && !item.href" class="group-label"
                        >{{item.text}}</span
                    >
                    <a
                        *for="child of item.children"
                        class="child"
                        href="{{child.href}}"
                        >{{child.text}}</a
                    >
                </div>
            </div>

            <div class="bottom-wrapper">
                <img
                    class="bottom-image"
                    src="/Images/tron.jpg"
                    alt="Tron Effect"
                />
            </div>
        `},class{links=[{href:`/`,text:`Home`},{href:`/accessories/`,text:`Accessories`},{href:`/battery/`,text:`Battery`},{href:`/battery-activator/`,text:`Battery Activator`},{href:`/charger/`,text:`Charger`},{href:`/community/`,text:`Community`},{href:`/connect-through-usb-port/`,text:`Connect through USB Port`},{href:`/connect-via-bluetooth/`,text:`Connect via Bluetooth`},{href:`/connect-with-20-pin-cable/`,text:`Connect with 20-pin Cable`},{href:`/controller/`,text:`Controller`},{href:`/display-unit/`,text:`Display Unit`},{href:`/files/`,text:`Files`},{text:`Hardware`,children:[{href:`/metahack/`,text:`MetaHack`},{href:`/programming-cable/`,text:`Programming Cable`},{href:`/connect-through-usb-port/#can-bridge`,text:`Revvia CAN Bridge`}]},{href:`/limp-home/`,text:`Limp Home`},{href:`/motor/`,text:`Motor`},{href:`/parts/`,text:`Parts`},{href:`/problems/`,text:`Problems`},{href:`/programming/`,text:`Programming`},{href:`/protocol/`,text:`Protocol`,children:[{href:`https://revvia.github.io/docs/en/protocol/serial/`,text:`Serial Protocol`},{href:`https://revvia.github.io/docs/en/protocol/can/`,text:`CAN Protocol`},{href:`https://revvia.github.io/docs/en/can-messages/`,text:`CAN Messages`},{href:`https://revvia.github.io/docs/en/settings/`,text:`Settings`},{href:`https://revvia.github.io/docs/en/faults/`,text:`Faults`}]},{href:`/registration/`,text:`Registration & VIN`},{href:`/removing-alarm-system/`,text:`Removing Alarm System`},{href:`/software/`,text:`Software`,children:[{href:`/revvia/`,text:`Revvia`},{href:`/windows-software/`,text:`EM-v3`}]},{href:`/tools/`,text:`Tools`},{href:`/tutorials/`,text:`Tutorials`}]});