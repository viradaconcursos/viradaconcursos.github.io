/* Virada Concursos: vídeo "Como funciona a aula" na frente da aula grátis.
   Abre sozinho até a pessoa fechar ou assistir até o fim; depois fica só o botão para rever. */
(function(){
  var KEY="vc_como_funciona_v1", SRC="/demo.mp4";
  function seen(){try{return localStorage.getItem(KEY)==="1"}catch(e){return false}}
  function mark(){try{localStorage.setItem(KEY,"1")}catch(e){}}
  var css=''+
  '.cf-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(8,16,28,.82);display:flex;align-items:center;justify-content:center;padding:14px;font-family:"Public Sans",system-ui,sans-serif}'+
  '.cf-box{position:relative;display:flex;flex-direction:column;align-items:center;gap:12px;max-height:100%}'+
  '.cf-box video{display:block;height:min(74vh,640px);max-width:92vw;aspect-ratio:9/16;object-fit:contain;border-radius:18px;border:5px solid #0a1220;background:#0a1220;box-shadow:0 18px 50px rgba(0,0,0,.45)}'+
  '.cf-title{color:#eef3ef;font-weight:700;font-size:17px;text-align:center;margin:0}'+
  '.cf-row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}'+
  '.cf-btn{font:700 15px/1 "Public Sans",system-ui,sans-serif;border:0;border-radius:999px;padding:12px 18px;cursor:pointer}'+
  '.cf-go{background:#c7dc1d;color:#10302f}.cf-snd{background:#eef3ef;color:#10302f}'+
  '.cf-x{position:absolute;top:-10px;right:-10px;width:40px;height:40px;border-radius:50%;border:0;background:#eef3ef;color:#10302f;font:700 22px/40px system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.35)}'+
  '.cf-open{position:fixed;right:16px;bottom:16px;z-index:2147482999;background:#10302f;color:#eef3ef;border:2px solid #c7dc1d;border-radius:999px;padding:11px 16px;font:700 14px/1 "Public Sans",system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.3)}'+
  '@media(max-height:560px){.cf-box video{height:62vh}}';
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

  var ov=null, opener=null;
  function showOpener(){
    if(opener)return;
    opener=document.createElement("button");opener.className="cf-open";opener.type="button";
    opener.textContent="▶ Como funciona a aula";opener.onclick=function(){open(true)};
    document.body.appendChild(opener);
  }
  function close(){
    if(!ov)return; var v=ov.querySelector("video"); try{v.pause()}catch(e){}
    ov.remove(); ov=null; mark(); showOpener();
    document.removeEventListener("keydown",onKey);
  }
  function onKey(e){if(e.key==="Escape")close()}
  function open(byClick){
    if(ov)return;
    if(opener){opener.remove();opener=null}
    ov=document.createElement("div");ov.className="cf-ov";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-label","Vídeo: como funciona a aula");
    ov.innerHTML='<div class="cf-box"><button class="cf-x" type="button" aria-label="Fechar vídeo">×</button>'+
      '<video src="'+SRC+'" playsinline controls preload="auto"></video>'+
      '<p class="cf-title">Veja como funciona a aula antes de começar</p>'+
      '<div class="cf-row"><button class="cf-btn cf-snd" type="button" hidden>🔊 Ativar som</button><button class="cf-btn cf-go" type="button">Ir para a aula</button></div></div>';
    document.body.appendChild(ov);
    var v=ov.querySelector("video"), snd=ov.querySelector(".cf-snd");
    ov.querySelector(".cf-x").onclick=close; ov.querySelector(".cf-go").onclick=close;
    ov.addEventListener("click",function(e){if(e.target===ov)close()});
    document.addEventListener("keydown",onKey);
    snd.onclick=function(){v.muted=false;v.currentTime=0;v.play();snd.hidden=true};
    v.addEventListener("volumechange",function(){if(!v.muted)snd.hidden=true});
    v.addEventListener("ended",function(){mark();ov&&(ov.querySelector(".cf-go").textContent="Começar a aula")});
    var p=v.play();
    if(p&&p.catch)p.catch(function(){v.muted=true;snd.hidden=false;v.play().catch(function(){})});
    if(!byClick)setTimeout(function(){if(v.paused&&!v.muted){v.muted=true;snd.hidden=false;v.play().catch(function(){})}},600);
  }
  function start(){ if(seen()) showOpener(); else open(false); }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start); else start();
})();
