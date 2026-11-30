// v69: clima/estradas, clientes VIP, greve, fazenda, licitações grandes, eventos aleatórios, herdeiros, jatinho, exportação
(function(){const W=window,H=36e5,D=24*H;const pk=a=>a[Math.random()*a.length|0],ri=(a,b)=>Math.floor(a+Math.random()*(b-a+1));
const nl=id=>{const l=S.lojas[id];try{return l?nomeLoja(l):"?"}catch(e){return l?l.cid:"?"}};
const at=()=>S.lojas.filter(l=>l&&!l.encerrada&&l.tipo!=="transp");
const sv=()=>{try{save()}catch(e){}try{render()}catch(e){}};
const MZ=()=>(typeof EMP!=="undefined"&&EMP.LP)?"LP":Object.keys(S.ecx||{})[0];
const cxG=()=>S.ecx[MZ()]||0;const gasta=(v,d)=>{S.ecx[MZ()]=cxG()-v;try{log(`${d} – ${R$(v)}`)}catch(e){}};const ganha=(v,d)=>{S.ecx[MZ()]=cxG()+v;try{log(`${d} + ${R$(v)}`)}catch(e){}};
const uf=c=>{try{return CID[c].uf}catch(e){return"RO"}};const dt=t=>new Date(t).toLocaleDateString("pt-BR");
const ntf=t=>{try{toast(t)}catch(e){}try{log(t)}catch(e){}};
function X(){S.v69=S.v69||{};const x=S.v69;x.vip=x.vip||[];x.ofV=x.ofV||[];x.faz=x.faz||{ha:0,pl:[]};x.lic=x.lic||[];x.ev=x.ev||[];x.her=x.her||[];x.exp=x.exp||[];x.ef=x.ef||{};return x}
const nomes=["Construtora Rondon","Agropecuária Vale do Guaporé","Mineração Ariquemes","Frigorífico Norte","Fazenda Santa Luzia","Transportadora Madeira","Usina Jirau","Cooperativa Agro MT","Construtora Amazônia","Grupo Bom Futuro"];
// ===== efeitos nas vendas =====
function fator(l){const x=X();let f=0;const u=uf(l.cid);
 if(x.chuva&&S.simMs<x.chuva.ate&&x.chuva.ufs.includes(u))f-=.2;
 if(x.greve&&x.greve.st==="parada"&&S.simMs<x.greve.ate&&x.greve.emp===l.emp)f-=.5;
 const e=x.ef[l.id];if(e&&S.simMs<e.ate)f+=e.f;
 if(x.jato)f+=.03;
 x.her.forEach(h=>{if(h.emp===l.emp&&h.nv>=3)f+=.02*h.nv});
 return f}
function wrapVenda(){if(W._v69v||typeof venda!=="function")return;W._v69v=1;const oV=venda;W.venda=function(l){const a=l&&l.venda?+l.venda.dia||0:0;const r=oV.apply(this,arguments);try{if(l&&l.venda){const d=(+l.venda.dia||0)-a;if(d>0){const f=fator(l);if(f){const ex=d*f;l.venda.dia+=ex;l.venda.mes=(l.venda.mes||0)+ex;S.lcx[l.id]=(S.lcx[l.id]||0)+ex*.4}}}}catch(e){}return r}}
// ===== 1) clima =====
function clima(){const x=X();if(x.chuva&&S.simMs>=x.chuva.ate){ntf("☀️ Tempo firmou, estradas liberadas");x.chuva=null}
 if(!x.chuva&&x.prxC&&S.simMs>x.prxC){x.prxC=0;const ufs=pk([["RO"],["RO","AC"],["AC"],["MT"]]);x.chuva={ufs,ate:S.simMs+ri(2,6)*D};ntf(`🌧️ Chuva forte! BR-364 com trechos fechados em ${ufs.join("/")}: vendas −20% e caminhões atrasam`);
  (S.frota||[]).forEach(v=>{if(v.chega)v.chega+=ri(6,24)*H})}
 if(!x.prxC||S.simMs>x.prxC)x.prxC=S.simMs+ri(15,40)*D}
// ===== 2) VIP =====
function vip(){const x=X();if(!x.prxV||S.simMs>x.prxV){x.prxV=S.simMs+ri(10,25)*D;const n=pk(nomes);if(!x.vip.find(v=>v.n===n)&&x.ofV.length<3)x.ofV.push({id:Date.now(),n,mes:ri(8,40)*10000,desc:ri(5,15),ate:S.simMs+5*D})}
 x.ofV=x.ofV.filter(o=>S.simMs<o.ate);
 x.vip.forEach(v=>{if(!v.prx)v.prx=S.simMs+30*D;if(S.simMs>v.prx){v.prx+=30*D;if(Math.random()<.12){v.sat=(v.sat||100)-25;ntf(`😠 ${v.n} reclamou de atraso na entrega (satisfação ${v.sat}%)`);if(v.sat<=0){x.vip=x.vip.filter(z=>z!==v);ntf(`❌ ${v.n} cancelou o contrato VIP`);return}}const val=v.mes*(1-v.desc/100);ganha(val,`⭐ Contrato VIP ${v.n}`)}})}
W.v69vip=id=>{const x=X(),o=x.ofV.find(z=>z.id===id);if(!o)return;x.vip.push({n:o.n,mes:o.mes,desc:o.desc,sat:100,prx:S.simMs+30*D});x.ofV=x.ofV.filter(z=>z!==o);ntf(`🤝 Fechou contrato VIP com ${o.n}`);sv()};
W.v69vipRec=id=>{const x=X();x.ofV=x.ofV.filter(z=>z.id!==id);sv()};
W.v69vipAgr=i=>{const v=X().vip[i];if(!v)return;if(cxG()<30000)return toast("Precisa de R$ 30 mil");gasta(30000,`🎁 Brinde/visita ao cliente ${v.n}`);v.sat=Math.min(100,(v.sat||100)+30);sv()};
// ===== 3) greve =====
function greve(){const x=X();if(x.greve&&x.greve.st==="parada"&&S.simMs>=x.greve.ate){ntf("✅ Greve acabou, funcionários voltaram");x.greve=null}
 if(x.greve&&x.greve.st==="pedido"&&S.simMs>x.greve.prazo){x.greve.st="parada";x.greve.ate=S.simMs+ri(3,7)*D;ntf(`✊ GREVE na ${x.greve.emp}! Vendas −50% por alguns dias`)}
 if(!x.greve&&(!x.prxG||S.simMs>x.prxG)){if(x.prxG){const emps=[...new Set(at().map(l=>l.emp))];const e=pk(emps);const n=at().filter(l=>l.emp===e).length;x.greve={emp:e,st:"pedido",pct:ri(8,15),custo:n*ri(25,60)*1000,prazo:S.simMs+3*D};ntf(`📢 Sindicato da ${e} pede ${x.greve.pct}% de aumento. Responda em 3 dias (Sala do Chefe)`)}x.prxG=S.simMs+ri(60,120)*D}}
W.v69grv=op=>{const x=X(),g=x.greve;if(!g||g.st!=="pedido")return;
 if(op==="dar"){gasta(g.custo,`🤝 Aumento de ${g.pct}% para a ${g.emp}`);(S.func||[]).forEach(f=>{const l=S.lojas[f.loja];if(l&&l.emp===g.emp&&f.sal)f.sal=Math.round(f.sal*(1+g.pct/100))});x.greve=null}
 else if(op==="neg"){if(Math.random()<.6){const c=g.custo*.5;gasta(c,`🤝 Acordo pela metade (${Math.round(g.pct/2)}%) com a ${g.emp}`);(S.func||[]).forEach(f=>{const l=S.lojas[f.loja];if(l&&l.emp===g.emp&&f.sal)f.sal=Math.round(f.sal*(1+g.pct/200))});x.greve=null}else{g.st="parada";g.ate=S.simMs+ri(2,4)*D;ntf("✊ Negociação falhou, começou a greve")}}
 else{g.st="parada";g.ate=S.simMs+ri(3,7)*D;ntf(`✊ Você recusou. GREVE na ${g.emp}`)}sv()};
// ===== 5) fazenda =====
const CULT={soja:["🌱 Soja",120,3800],milho:["🌽 Milho",100,2600],gado:["🐂 Gado",240,5200]};
W.v69terra=ha=>{const c=ha*15000;if(cxG()<c)return toast("Caixa insuficiente");gasta(c,`🌾 Comprou ${ha} hectares de terra`);X().faz.ha+=ha;sv()};
W.v69plantar=k=>{const f=X().faz,liv=f.ha-f.pl.reduce((a,p)=>a+p.ha,0);if(liv<=0)return toast("Sem terra livre");const c=liv*(k==="gado"?3000:1800);if(cxG()<c)return toast("Caixa insuficiente");gasta(c,`${CULT[k][0]}: plantio/compra em ${liv} ha`);f.pl.push({k,ha:liv,col:S.simMs+CULT[k][1]*D});sv()};
function fazenda(){const f=X().faz;f.pl=f.pl.filter(p=>{if(S.simMs<p.col)return true;const pr=CULT[p.k][2]*(.7+Math.random()*.6);ganha(p.ha*pr,`${CULT[p.k][0]}: colheita/venda de ${p.ha} ha`);return false})}
// ===== 6) licitações grandes =====
const ORG=["Prefeitura de Porto Velho","Governo de Rondônia","DNIT","Prefeitura de Cuiabá","Governo do Acre","Exército – 17ª Brigada","Prefeitura de Ji-Paraná"];
function licit(){const x=X();if(!x.prxL||S.simMs>x.prxL){x.prxL=S.simMs+ri(12,30)*D;if(x.lic.filter(l=>!l.fim).length<2)x.lic.push({id:Date.now(),o:pk(ORG),v:ri(10,80)*100000,ate:S.simMs+4*D})}
 x.lic.forEach(l=>{if(!l.fim&&S.simMs>l.ate){l.fim=1;if(l.lance){const riv=l.v*(.78+Math.random()*.22);if(l.lance<=riv){const lucro=l.lance*.22;ganha(l.lance,`🏛️ Ganhou licitação ${l.o}`);gasta(l.lance-lucro,`📦 Custo de entregar licitação ${l.o}`);l.res="ganhou"}else{l.res="perdeu";ntf(`🏛️ Perdeu a licitação ${l.o} (rival deu ${R$(riv)})`)}}else l.res="não participou"}});x.lic=x.lic.slice(-8)}
W.v69lance=id=>{const l=X().lic.find(z=>z.id===id);if(!l)return;const p=prompt(`Valor do seu lance (edital: ${R$(l.v)}). Menor preço ganha, mas abaixo de ~78% dá prejuízo.`,Math.round(l.v*.9));if(!p)return;const n=+String(p).replace(/\D/g,"");if(n>0){l.lance=n;sv()}};
// ===== 9) eventos aleatórios =====
function eventos(){const x=X();if(!x.prxE||S.simMs>x.prxE){const ok=!!x.prxE;x.prxE=S.simMs+ri(18,45)*D;if(!ok)return;const ls=at();if(!ls.length)return;const l=pk(ls);const t=pk(["fogo","enchente","fiscal","famoso","furto","viral"]);
 if(t==="fogo"){const p=ri(80,400)*1000;S.lcx[l.id]=(S.lcx[l.id]||0)-p;x.ef[l.id]={f:-.6,ate:S.simMs+5*D};ntf(`🔥 Incêndio em ${nl(l.id)}! Prejuízo de ${R$(p)} e loja meio parada por 5 dias`)}
 if(t==="enchente"){const p=ri(50,250)*1000;S.lcx[l.id]=(S.lcx[l.id]||0)-p;x.ef[l.id]={f:-.4,ate:S.simMs+4*D};ntf(`🌊 Enchente atingiu ${nl(l.id)}: ${R$(p)} de estoque perdido`)}
 if(t==="fiscal"){const p=ri(20,180)*1000;gasta(p,`🧾 Fiscalização da Receita: multa`);ntf(`🧾 Fiscal da Receita multou o grupo em ${R$(p)}`)}
 if(t==="famoso"){x.ef[l.id]={f:.5,ate:S.simMs+7*D};ntf(`🌟 Um cantor famoso postou foto em ${nl(l.id)}! Vendas +50% por 7 dias`)}
 if(t==="furto"){const p=ri(15,90)*1000;S.lcx[l.id]=(S.lcx[l.id]||0)-p;ntf(`🚨 Furto na ${nl(l.id)}: levaram ${R$(p)}`)}
 if(t==="viral"){x.ef[l.id]={f:.3,ate:S.simMs+10*D};ntf(`📱 Vídeo da ${nl(l.id)} viralizou! +30% por 10 dias`)}
 x.ev.unshift({t:S.simMs,l:l.id,k:t});x.ev=x.ev.slice(0,10)}}
// ===== 10) herdeiros =====
W.v69filho=()=>{const n=prompt("Nome do(a) herdeiro(a):");if(!n)return;X().her.push({n,nv:1,xp:0,emp:null});sv()};
W.v69treina=i=>{const h=X().her[i];if(!h)return;const c=h.nv*150000;if(h.nv>=5)return toast("Já está no nível máximo");if(cxG()<c)return toast("Precisa de "+R$(c));gasta(c,`🎓 Curso/MBA para ${h.n}`);h.nv++;ntf(`🎓 ${h.n} subiu para nível ${h.nv}`);sv()};
W.v69assume=(i,e)=>{const h=X().her[i];if(!h)return;h.emp=e||null;if(e)ntf(`👔 ${h.n} assumiu a ${e}${h.nv<3?" (ainda inexperiente: sem bônus até nível 3)":""}`);sv()};
// ===== 11) jatinho =====
W.v69jato=()=>{const x=X();if(x.jato)return;if(cxG()<8e6)return toast("Jatinho custa R$ 8 milhões");gasta(8e6,"✈️ Comprou jatinho executivo");x.jato={ano:2026};sv()};
W.v69voo=()=>{const x=X();if(!x.jato)return;if(x.voo&&S.simMs<x.voo)return toast("Avião em manutenção até "+dt(x.voo));gasta(25000,"✈️ Viagem de negócios (combustível)");x.voo=S.simMs+7*D;const r=Math.random();if(r<.5){const v=ri(15,90)*10000;ganha(v,"🤝 Fechou negócio na viagem")}else if(r<.8){const o=pk(nomes);X().ofV.push({id:Date.now(),n:o,mes:ri(20,60)*10000,desc:ri(3,8),ate:S.simMs+5*D});ntf("✈️ Na viagem você conseguiu um cliente VIP novo: "+o)}else ntf("✈️ Viagem não rendeu nada dessa vez");sv()};
function jatoMes(){const x=X();if(!x.jato)return;if(!x.jato.prx)x.jato.prx=S.simMs+30*D;if(S.simMs>x.jato.prx){x.jato.prx+=30*D;gasta(90000,"✈️ Hangar, piloto e manutenção do jatinho")}}
// ===== 12) exportação =====
const DEST={bol:["🇧🇴 Bolívia (Guayaramerín)",6,.18],peru:["🇵🇪 Peru (via Rio Branco)",10,.28]};
W.v69exp=k=>{const v=+String(prompt("Valor da carga a exportar (R$):","300000")||"").replace(/\D/g,"");if(!v)return;if(cxG()<v)return toast("Caixa insuficiente");gasta(v,`🚛 Carga exportada para ${DEST[k][0]}`);X().exp.push({k,v,ch:S.simMs+DEST[k][1]*D});sv()};
function exporta(){const x=X();x.exp=x.exp.filter(e=>{if(S.simMs<e.ch)return true;if(Math.random()<.1){const m=e.v*.3;ntf(`🛃 Alfândega segurou parte da carga para ${DEST[e.k][0]} (perda ${R$(m)})`);ganha(e.v-m,"🛃 Carga liberada parcialmente");return false}const cam=.85+Math.random()*.35;const rec=e.v*(1+DEST[e.k][2])*cam;ganha(rec,`🌎 Exportação para ${DEST[e.k][0]} (câmbio ${cam>1?"bom":"ruim"})`);return false})}
// ===== tela =====
function card(){const x=X(),f=x.faz,liv=f.ha-f.pl.reduce((a,p)=>a+p.ha,0),emps=[...new Set(at().map(l=>l.emp))];let h=`<div class="card"><h3>🌦️ Clima e estradas</h3><p>${x.chuva&&S.simMs<x.chuva.ate?`🌧️ Chuva forte em <b>${x.chuva.ufs.join("/")}</b> até ${dt(x.chuva.ate)} (vendas −20%, caminhões atrasando)`:"☀️ Tempo bom, estradas abertas"}</p></div>`;
 if(x.greve){const g=x.greve;h+=`<div class="card" style="border:2px solid #e74c3c"><h3>✊ Sindicato – ${g.emp}</h3>${g.st==="pedido"?`<p>Pedem <b>${g.pct}%</b> de aumento (custo ~${R$(g.custo)}). Prazo: ${dt(g.prazo)}</p><button class="b g" onclick="v69grv('dar')">Dar aumento</button> <button class="b" onclick="v69grv('neg')">Negociar metade</button> <button class="b r" onclick="v69grv('nao')">Recusar</button>`:`<p>EM GREVE até ${dt(g.ate)} (vendas −50%)</p>`}</div>`}
 h+=`<div class="card"><h3>⭐ Clientes VIP</h3>${x.vip.map((v,i)=>`<div>${v.n} – ${R$(v.mes*(1-v.desc/100))}/mês · satisfação ${v.sat||100}% <button class="b" onclick="v69vipAgr(${i})">🎁 Agradar (R$30k)</button></div>`).join("")||"<p class='muted'>Nenhum ainda</p>"}${x.ofV.map(o=>`<div style="margin-top:6px">📩 <b>${o.n}</b> quer contrato de ${R$(o.mes)}/mês com ${o.desc}% de desconto <button class="b g" onclick="v69vip(${o.id})">Aceitar</button> <button class="b" onclick="v69vipRec(${o.id})">Recusar</button></div>`).join("")}</div>`;
 h+=`<div class="card"><h3>🏛️ Licitações grandes</h3>${x.lic.slice().reverse().map(l=>`<div>${l.o} – edital ${R$(l.v)} · ${l.fim?`<b>${l.res}</b>`:`até ${dt(l.ate)} ${l.lance?`(seu lance ${R$(l.lance)})`:""} <button class="b g" onclick="v69lance(${l.id})">Dar lance</button>`}</div>`).join("")||"<p class='muted'>Nenhuma aberta</p>"}</div>`;
 h+=`<div class="card"><h3>🚜 Fazenda</h3><p>${f.ha} ha (${liv} livres). Terra: R$ 15 mil/ha</p><button class="b" onclick="v69terra(100)">Comprar 100 ha</button> <button class="b" onclick="v69terra(500)">Comprar 500 ha</button><br>${liv>0?`<button class="b g" onclick="v69plantar('soja')">🌱 Soja (120 dias)</button> <button class="b g" onclick="v69plantar('milho')">🌽 Milho (100 dias)</button> <button class="b g" onclick="v69plantar('gado')">🐂 Gado (240 dias)</button>`:""}${f.pl.map(p=>`<div>${CULT[p.k][0]} – ${p.ha} ha · colheita ${dt(p.col)}</div>`).join("")}</div>`;
 h+=`<div class="card"><h3>👨‍👩‍👧 Herdeiros</h3>${x.her.map((s,i)=>`<div>${s.n} – nível ${s.nv}/5 ${s.emp?`· comanda <b>${s.emp}</b>`:""} <button class="b" onclick="v69treina(${i})">🎓 Treinar (${R$(s.nv*150000)})</button> <select onchange="v69assume(${i},this.value)"><option value="">— cargo —</option>${emps.map(e=>`<option ${s.emp===e?"selected":""}>${e}</option>`).join("")}</select></div>`).join("")}<button class="b" onclick="v69filho()">+ Adicionar herdeiro</button><p class="muted" style="font-size:12px">A partir do nível 3, quem comanda uma empresa dá +2% de vendas por nível.</p></div>`;
 h+=`<div class="card"><h3>✈️ Jatinho</h3>${x.jato?`<p>Seu jatinho dá +3% em todas as vendas. Custo R$ 90 mil/mês.</p><button class="b g" onclick="v69voo()">Viagem de negócios (R$ 25 mil)</button>`:`<button class="b" onclick="v69jato()">Comprar jatinho – R$ 8 milhões</button>`}</div>`;
 h+=`<div class="card"><h3>🌎 Exportação</h3>${Object.keys(DEST).map(k=>`<button class="b" onclick="v69exp('${k}')">Exportar para ${DEST[k][0]} (${DEST[k][1]} dias, ~+${DEST[k][2]*100}%)</button> `).join("")}${x.exp.map(e=>`<div>🚛 ${R$(e.v)} → ${DEST[e.k][0]} chega ${dt(e.ch)}</div>`).join("")}</div>`;
 if(x.ev.length)h+=`<div class="card"><h3>📰 Últimos acontecimentos</h3>${x.ev.map(e=>`<div>${dt(e.t)} – ${({fogo:"🔥 Incêndio",enchente:"🌊 Enchente",fiscal:"🧾 Fiscal",famoso:"🌟 Famoso visitou",furto:"🚨 Furto",viral:"📱 Viralizou"})[e.k]} – ${nl(e.l)}</div>`).join("")}</div>`;
 return h}
let inst=false;function instala(){if(inst||typeof V==="undefined"||!V.chefe)return;inst=true;const o=V.chefe;V.chefe=function(){const a=o.apply(this,arguments);let c="";try{c=card()}catch(e){console.warn(e)}return a+c};try{render()}catch(e){}}
setTimeout(()=>{wrapVenda();instala()},15000);
setInterval(()=>{try{if(typeof S==="undefined"||!S||!S.lojas||!S.ecx)return;wrapVenda();clima();vip();greve();fazenda();licit();eventos();jatoMes();exporta()}catch(e){console.warn("v69",e)}},1000);
})();
