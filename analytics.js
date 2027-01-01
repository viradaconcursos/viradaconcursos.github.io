/* Virada Concursos: Google Analytics 4 só depois do consentimento (LGPD). */
(function(){
  var GA_ID = "G-FJY70WZ2PJ", KEY = "vc_consent_v1";
  function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function set(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  var booted=false;
  function boot(){
    if(booted||!/^G-[A-Z0-9]+$/.test(GA_ID)||GA_ID==="G-XXXXXXXXXX")return; booted=true;
    var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+GA_ID;document.head.appendChild(s);
    window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
    gtag("js",new Date());gtag("config",GA_ID,{page_location:location.origin+location.pathname});
  }
  function track(name,params){if(booted&&window.gtag)gtag("event",name,params||{})}
  document.addEventListener("click",function(e){
    var a=e.target.closest&&e.target.closest("a");if(!a||!a.href)return;
    var page=location.pathname;
    if(/pay\.hotmart\.com/.test(a.href))track("begin_checkout",{link_url:a.href.split("?")[0],page_path:page});
    else if(/\/demo-[^\/]+\.html/.test(a.href))track("aula_gratis",{link_url:a.pathname,page_path:page});
    else if(/instagram\.com/.test(a.href))track("instagram",{page_path:page});
  },true);
  function banner(show){var b=document.getElementById("cookie");if(b)b.style.display=show?"block":"none"}
  function ready(){
    var b=document.getElementById("cookie");
    if(b){b.addEventListener("click",function(e){var v=e.target.getAttribute&&e.target.getAttribute("data-consent");if(!v)return;set(v);banner(false);if(v==="granted")boot()})}
    var c=get();if(c==="granted")boot();else if(!c)banner(true);
  }
  window.viradaCookies={open:function(){banner(true)}};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ready);else ready();
})();
