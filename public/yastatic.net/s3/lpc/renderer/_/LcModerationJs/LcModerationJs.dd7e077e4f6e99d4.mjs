"use strict";(globalThis.__LOADABLE_LOADED_CHUNKS__=globalThis.__LOADABLE_LOADED_CHUNKS__||[]).push([[8038],{11757(t,e,n){n.r(e),n.d(e,{LcModerationJs:()=>u});var i=n(90283),o=n(41594),r=n.n(o),s=n(39742),p=n(20148),c=n(51817);class l extends r().PureComponent{componentDidMount(){!c.s&&p.S&&this.appendCustomScript()}componentWillUnmount(){this.removeCustomScript()}render(){return null}appendCustomScript(){let{nonce:t,content:e}=this.props,n=document.querySelector(".page__container");e&&n&&(this.removeCustomScript(),this.scriptElement=document.createElement("script"),this.scriptElement.textContent=`
            (function(window, document, location, history) {
                ${e}
            }).apply(
                window.proxyWindow,
                [window.proxyWindow, window.proxyDocument, window.proxyLocation, window.proxyHistory]
            );
        `,this.scriptElement.setAttribute("nonce",t),n.appendChild(this.scriptElement))}removeCustomScript(){this.scriptElement&&this.scriptElement.parentNode&&(this.scriptElement.parentNode.removeChild(this.scriptElement),this.scriptElement=null)}constructor(...t){super(...t),this.scriptElement=null}}let m=(0,s.M)(l);function u(t){return(0,i.jsx)(m,{...t,withLcSection:!1})}}}]);