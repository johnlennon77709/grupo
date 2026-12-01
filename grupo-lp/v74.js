// v74: tela de abertura com a foto da fachada da Lubriporto Porto Velho
(function(){
function img(){try{return (S.fotos&&S.fotos[0])||(typeof FOTO_PADRAO!=="undefined"&&FOTO_PADRAO[0])||""}catch(e){return""}}
function abre(){if(typeof S==="undefined"||!S||!S.lojas)return setTimeout(abre,300);const src=img();if(!src||document.getElementById("v74sp"))return;
 const d=document.createElement("div");d.id="v74sp";d.style.cssText="position:fixed;inset:0;z-index:99999;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:opacity .6s;cursor:pointer";
 d.innerHTML='<img src="'+src+'" style="max-width:100%;max-height:80vh;object-fit:contain"><div style="margin-top:18px;color:#fff;font:600 16px system-ui;background:#ffffff22;padding:8px 18px;border-radius:20px">Grupo LP · toque para entrar</div>';
 const fecha=()=>{d.style.opacity=0;setTimeout(()=>d.remove(),600)};d.onclick=fecha;setTimeout(fecha,4000);document.body.appendChild(d)}
setTimeout(abre,200);
})();
