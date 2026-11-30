// v71: escolher qual aviao comprar
(function(){const W=window,D=864e5;
const MZ=()=>(typeof EMP!=="undefined"&&EMP.LP)?"LP":Object.keys(S.ecx||{})[0];
const cxG=()=>S.ecx[MZ()]||0;const gasta=(v,d)=>{S.ecx[MZ()]=cxG()-v;try{log(`${d} – ${R$(v)}`)}catch(e){}};
const sv=()=>{try{save()}catch(e){}try{render()}catch(e){}};
const AV=[
 {k:"c182",n:"Cessna 182 Skylane",t:"Monomotor 4 lugares",p:1.8e6,b:.01,m:25000,vel:"260 km/h"},
 {k:"kingair",n:"Beechcraft King Air 250",t:"Turbo-hélice 8 lugares",p:5e6,b:.02,m:60000,vel:"560 km/h"},
 {k:"phenom100",n:"Embraer Phenom 100",t:"Jato leve 5 lugares",p:8e6,b:.03,m:90000,vel:"720 km/h"},
 {k:"phenom300",n:"Embraer Phenom 300E",t:"Jato leve 8 lugares",p:18e6,b:.05,m:160000,vel:"830 km/h"},
 {k:"praetor",n:"Embraer Praetor 600",t:"Jato médio 12 lugares",p:45e6,b:.07,m:300000,vel:"870 km/h"},
 {k:"g650",n:"Gulfstream G650",t:"Jato de luxo 16 lugares",p:120e6,b:.1,m:700000,vel:"950 km/h"},
 {k:"heli",n:"Helicóptero Robinson R66",t:"Helicóptero 5 lugares",p:3.5e6,b:.015,m:40000,vel:"230 km/h"}];
const X=()=>{S.v69=S.v69||{};return S.v69};const mod=()=>{const j=X().jato;return j&&AV.find(a=>a.k===j.mod)||(j?AV[2]:null)};
W.v71compra=k=>{const a=AV.find(z=>z.k===k);if(!a)return;const x=X();const atual=mod();let troca=0;if(atual)troca=atual.p*.7;
 const custo=a.p-troca;if(cxG()<custo)return toast("Caixa insuficiente: precisa de "+R$(custo));
 if(!confirm(`${atual?`Trocar seu ${atual.n} (vale ${R$(troca)}) pelo`:"Comprar o"} ${a.n} por ${R$(custo)}?`))return;
 gasta(custo,`✈️ ${atual?"Trocou para o":"Comprou o"} ${a.n}`);x.jato=Object.assign(x.jato||{},{mod:a.k,ano:2026});sv()};
W.v71vende=()=>{const a=mod();if(!a)return;const v=a.p*.7;if(!confirm(`Vender o ${a.n} por ${R$(v)}?`))return;S.ecx[MZ()]=cxG()+v;try{log(`✈️ Vendeu o ${a.n} + ${R$(v)}`)}catch(e){}X().jato=null;sv()};
W.v69jato=()=>{const e=document.getElementById("v71box");if(e)e.scrollIntoView({behavior:"smooth"})};
// ajusta bonus e custo (v69 ja da +3% e cobra 90 mil)
function wrap(){if(W._v71v||typeof venda!=="function"||!W._v69v)return;W._v71v=1;const oV=venda;W.venda=function(l){const a0=l&&l.venda?+l.venda.dia||0:0;const r=oV.apply(this,arguments);try{const a=mod();if(a&&l&&l.venda){const d=(+l.venda.dia||0)-a0;const f=a.b-.03;if(d>0&&f){const ex=d/1.03*f;l.venda.dia+=ex;l.venda.mes=(l.venda.mes||0)+ex;S.lcx[l.id]=(S.lcx[l.id]||0)+ex*.4}}}catch(e){}return r}}
function mes(){const x=X(),a=mod();if(!a)return;const j=x.jato;if(!j.p71)j.p71=S.simMs+30*D;if(S.simMs>j.p71){j.p71+=30*D;const dif=a.m-90000;if(dif>0)gasta(dif,`✈️ Manutenção extra do ${a.n}`);else if(dif<0)S.ecx[MZ()]=cxG()-dif}}
function card(){const a=mod();return `<div class="card" id="v71box"><h3>✈️ Escolha seu avião</h3>${a?`<p>Você tem: <b>${a.n}</b> (${a.t}) · +${Math.round(a.b*1000)/10}% nas vendas · ${R$(a.m)}/mês <button class="b r" onclick="v71vende()">Vender (${R$(a.p*.7)})</button></p>`:""}
 ${AV.map(v=>`<div style="padding:8px 0;border-top:1px solid #ffffff14"><b>${v.n}</b> – ${v.t} · ${v.vel}<br><span class="muted" style="font-size:12px">${R$(v.p)} · +${Math.round(v.b*1000)/10}% vendas · manutenção ${R$(v.m)}/mês</span><br>${a&&a.k===v.k?"<b>✅ É o seu</b>":`<button class="b g" onclick="v71compra('${v.k}')">${a?"Trocar por este":"Comprar"}</button>`}</div>`).join("")}
 <p class="muted" style="font-size:12px">Na troca, seu avião atual entra por 70% do valor.</p></div>`}
let inst=false;function instala(){if(inst||typeof V==="undefined"||!V.chefe||!W.v69vip)return;inst=true;const o=V.chefe;V.chefe=function(){const h=o.apply(this,arguments);let c="";try{c=card()}catch(e){}return h+c};try{render()}catch(e){}}
setInterval(()=>{try{if(typeof S==="undefined"||!S||!S.ecx)return;instala();wrap();mes()}catch(e){console.warn("v71",e)}},1500);
})();
