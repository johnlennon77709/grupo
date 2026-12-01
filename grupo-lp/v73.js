// v73: entregas no interior – um caminhão leva TODOS os pedidos marcados, de várias lojas de uma vez
(function(){const W=window,H=36e5;
const A=()=>W.v52api;const sv=()=>{try{save()}catch(e){}try{render()}catch(e){}};
const nl=id=>{const l=S.lojas[id];try{return l?nomeLoja(l):"?"}catch(e){return l?l.cid:"?"}};
const hm=t=>new Date(t).toLocaleString("pt-BR",{weekday:"short",day:"2-digit",hour:"2-digit",minute:"2-digit"});
const SK=()=>{W.__v64sel=W.__v64sel||{};return W.__v64sel};
const pend=()=>((S.v64&&S.v64.ped)||[]).filter(p=>p.st==="pend");
const marcados=()=>pend().filter(p=>SK()[p.id]!==false);
W.v73todos=function(on){pend().forEach(p=>SK()[p.id]=!!on);sv()};
W.v73sai=function(){const a=A();if(!a)return;const sel=marcados();if(!sel.length)return toast("Marque os pedidos");
 const vid=+document.getElementById("v73v").value;const v=S.frota.find(z=>z.id===vid);if(!v||v.status!=="Garagem")return toast("Escolha um caminhão livre");
 const x=S.v64;x.loc=x.loc||{};const d=new Date(S.simMs);d.setDate(d.getDate()+1);d.setHours(6,0,0,0);const sai=d.getTime();const de=x.loc[v.id]||a.base();
 const lojas=[...new Set(sel.map(p=>p.loja))].map(i=>S.lojas[i]).filter(Boolean);const ordL=a.ordem(de,lojas,l=>l.cid);
 const st=[];ordL.forEach(l=>{const n=sel.filter(p=>p.loja===l.id).length;st.push({tipo:"carga",nome:`Carregar em ${nl(l.id)} (${n} pedido${n>1?"s":""})`,cid:l.cid,par:.5+.1*n})});
 const ult=ordL[ordL.length-1].cid;const cids=[...new Set(sel.map(p=>p.cid))];const ord=a.ordem(ult,cids,c=>c);
 ord.forEach(c=>{const ps=sel.filter(p=>p.cid===c);st.push({tipo:"ent",nome:`${c} (${ps.map(p=>p.cli).join(", ")})`,cid:c,par:.4*ps.length,ped:ps.map(p=>p.id)})});
 let t=sai,cur=de;const par=st.map(s=>{const k=a.km(cur,s.cid);t+=(k<=600?k/65:k/65*2.4)*H;const o=Object.assign({},s,{c:s.cid,t,km:k});t+=(s.par||.5)*H;cur=s.cid;return o});
 sel.forEach(p=>{p.st="carregado";p.v_=v.id});const r={id:S.nid++,k:"int",v:v.id,carga:[],par,i:0,c:"entregas no interior",loja:ordL[0].id,sai,feitas:0};a.G().rotas.push(r);v.status="Entregando";
 a.H_(`🚜 ${v.mod} ${v.placa} vai levar ${sel.length} pedido(s) de ${ordL.length} loja(s) – sai ${hm(sai)}: ${ordL.map(l=>l.cid).join(" → ")} → ${ord.join(" → ")}`);sv()};
function card(){const a=A();if(!a)return"";const ps=pend();if(!ps.length)return"";const m=marcados();const lv=a.livres();const tot=m.reduce((s,p)=>s+p.v,0);const nL=new Set(m.map(p=>p.loja)).size;const loc=(S.v64&&S.v64.loc)||{};
 return `<div class="card" style="border:2px solid #22c55e"><h3>🚚 Mandar vários pedidos num caminhão só</h3><p style="font-size:13px">Marcados: <b>${m.length}</b> de ${ps.length} pedido(s) · ${nL} loja(s) · ${R$(tot)}</p>
 <p class="muted" style="font-size:12px">Marque os pedidos na lista "Entregas no interior" logo abaixo (pode ser de lojas diferentes). O caminhão passa em cada loja pra carregar e depois faz todas as entregas.</p>
 <div class="row" style="gap:6px;flex-wrap:wrap;margin:6px 0"><button class="b" onclick="v73todos(1)">☑️ Marcar todos</button><button class="b" onclick="v73todos(0)">⬜ Desmarcar todos</button></div>
 <div class="row" style="gap:6px;flex-wrap:wrap"><select id="v73v">${lv.length?lv.map(v=>`<option value="${v.id}">${esc(v.mod)} ${v.placa}${loc[v.id]?" (em "+esc(loc[v.id])+")":""}</option>`).join(""):`<option value="">Nenhum caminhão livre</option>`}</select><button class="b g" onclick="v73sai()" ${lv.length&&m.length?"":"disabled"}>📦 Carregar TODOS os marcados – sai amanhã 6h</button></div></div>`}
let inst=false;function instala(){if(inst||typeof V==="undefined"||!V.frota||!A()||!W.v64sai)return;inst=true;const o=V.frota;V.frota=function(){const r=o.apply(this,arguments);let c="";try{c=card()}catch(e){console.warn(e)}return c+r};try{render()}catch(e){}}
setInterval(()=>{try{if(typeof S==="undefined"||!S||!S.frota)return;instala()}catch(e){console.warn("v73",e)}},1500);
})();
