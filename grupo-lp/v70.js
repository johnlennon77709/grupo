// v70: politica, imprensa, fabrica propria, radio/TV, time de futebol, funcionario ladrao, processos trabalhistas, caloteiros, agenda do dono
(function(){const W=window,H=36e5,D=24*H;const pk=a=>a[Math.random()*a.length|0],ri=(a,b)=>Math.floor(a+Math.random()*(b-a+1));
const nl=id=>{const l=S.lojas[id];try{return l?nomeLoja(l):"?"}catch(e){return l?l.cid:"?"}};
const at=()=>S.lojas.filter(l=>l&&!l.encerrada&&l.tipo!=="transp");
const sv=()=>{try{save()}catch(e){}try{render()}catch(e){}};
const MZ=()=>(typeof EMP!=="undefined"&&EMP.LP)?"LP":Object.keys(S.ecx||{})[0];
const cxG=()=>S.ecx[MZ()]||0;const gasta=(v,d)=>{S.ecx[MZ()]=cxG()-v;try{log(`${d} – ${R$(v)}`)}catch(e){}};const ganha=(v,d)=>{S.ecx[MZ()]=cxG()+v;try{log(`${d} + ${R$(v)}`)}catch(e){}};
const dt=t=>new Date(t).toLocaleDateString("pt-BR");const ntf=t=>{try{toast(t)}catch(e){}try{log(t)}catch(e){}};
const pode=v=>{if(cxG()<v){toast("Caixa insuficiente: precisa de "+R$(v));return false}return true};
const dia=()=>Math.floor(S.simMs/D);
const PN=["Carlos","Marcos","Juliana","Fernanda","Roberto","Patrícia","Anderson","Cláudia","Rafael","Luciana","Diego","Sandra"];
const SN=["Silva","Souza","Oliveira","Pereira","Lima","Costa","Rodrigues","Almeida","Nascimento","Ferreira"];const nome=()=>pk(PN)+" "+pk(SN);
function X(){S.v70=S.v70||{};const x=S.v70;x.pol=x.pol||{};x.imp=x.imp||[];x.proc=x.proc||[];x.cal=x.cal||[];x.lad=x.lad||null;x.ag=x.ag||{d:0,h:3};x.bo=x.bo||{};x.jog=x.jog||[];return x}
// ===== efeitos =====
function fator(l){const x=X();let f=0;const p=x.pol;
 if(p.pref&&S.simMs<p.pref.ate)f+=p.pref.cid===l.cid?.08:.02;
 if(p.esc&&S.simMs<p.esc)f-=.12;
 x.imp.forEach(m=>{if(m.ef&&S.simMs<m.ate)f+=m.ef});
 if(x.radio)f+=.04;
 if(x.time&&x.time.bon&&S.simMs<x.time.bonAte)f+=x.time.bon;
 if(x.time)f+=.01;
 const b=x.bo[l.id];if(b&&S.simMs<b.ate)f+=b.f;
 return f}
function wrap(){if(W._v70v||typeof venda!=="function")return;W._v70v=1;const oV=venda;W.venda=function(l){const a=l&&l.venda?+l.venda.dia||0:0;const r=oV.apply(this,arguments);try{if(l&&l.venda){const d=(+l.venda.dia||0)-a;if(d>0){const f=fator(l);let ex=0;if(f){ex=d*f;l.venda.dia+=ex;l.venda.mes=(l.venda.mes||0)+ex;S.lcx[l.id]=(S.lcx[l.id]||0)+ex*.4}
 const x=X();if(x.fab)S.lcx[l.id]=(S.lcx[l.id]||0)+(d+ex)*.08;
 if(x.lad&&x.lad.loja===l.id&&!x.lad.pego){const roubo=(d+ex)*.05;S.lcx[l.id]=(S.lcx[l.id]||0)-roubo;x.lad.tot+=roubo}}}}catch(e){}return r}}
// ===== 4) politica =====
W.v70doa=()=>{const v=500000;if(!pode(v))return;gasta(v,"🗳️ Doação para campanha a prefeito");const x=X();const c=pk(at()).cid;if(Math.random()<.55){x.pol.pref={cid:c,ate:S.simMs+365*D};ntf(`🗳️ Seu candidato venceu em ${c}! Contratos da prefeitura: vendas +8% lá e +2% no resto por 1 ano`)}else ntf("🗳️ Seu candidato perdeu a eleição");if(Math.random()<.15){x.pol.esc=S.simMs+20*D;ntf("📰 ESCÂNDALO: imprensa descobriu a doação. Vendas −12% por 20 dias")}sv()};
W.v70cand=()=>{const v=2e6;if(!pode(v))return;gasta(v,"🗳️ Sua campanha para prefeito");const x=X();const c=pk(at()).cid;if(Math.random()<.4){x.pol.pref={cid:c,ate:S.simMs+4*365*D,eu:1};ntf(`🎉 VOCÊ FOI ELEITO PREFEITO de ${c}! Mandato de 4 anos: vendas +8% lá e +2% no resto`)}else ntf("🗳️ Você perdeu a eleição");if(Math.random()<.2){x.pol.esc=S.simMs+30*D;ntf("📰 ESCÂNDALO na campanha! Vendas −12% por 30 dias")}sv()};
// ===== 5) imprensa =====
const BOA=["Grupo LP gera 50 empregos na região","Lubriporto é eleita melhor empresa do ano","Dono do Grupo LP doa cestas básicas","Grupo LP bate recorde de vendas"];
const RUIM=["Clientes reclamam de atendimento no Grupo LP","Denúncia: caminhão do Grupo LP em más condições","Ex-funcionário acusa Grupo LP de atraso salarial","Produto com defeito gera reclamações"];
function imprensa(){const x=X();if(!x.prxI||S.simMs>x.prxI){const ok=!!x.prxI;x.prxI=S.simMs+ri(12,30)*D;if(!ok)return;const boa=Math.random()<(x.asses?.7:.5);
 const m={id:Date.now(),t:S.simMs,boa,tit:boa?pk(BOA):pk(RUIM),ef:boa?.06:-.1,ate:S.simMs+(boa?7:10)*D};x.imp.unshift(m);x.imp=x.imp.slice(0,8);ntf(`📰 Jornal: "${m.tit}" ${boa?"(vendas +6%)":"(vendas −10%)"}`)}
 if(x.asses){if(!x.asses.prx)x.asses.prx=S.simMs+30*D;if(S.simMs>x.asses.prx){x.asses.prx+=30*D;gasta(40000,"📣 Assessoria de imprensa (mensal)")}}}
W.v70resp=id=>{const m=X().imp.find(z=>z.id===id);if(!m||m.boa||m.resp)return;if(!pode(50000))return;gasta(50000,"📣 Nota oficial + direito de resposta");m.resp=1;m.ef=Math.random()<.7?0:-.05;ntf(m.ef?"📣 A resposta ajudou só um pouco":"📣 Resposta funcionou, o assunto morreu");sv()};
W.v70asses=()=>{const x=X();if(x.asses){x.asses=null}else x.asses={};sv()};
// ===== 6) fabrica =====
W.v70fab=()=>{const x=X();if(x.fab)return;if(!pode(15e6))return;gasta(15e6,"🏭 Construiu fábrica de lubrificantes LP");x.fab={ini:S.simMs};ntf("🏭 Fábrica própria pronta! Margem +8% em todas as vendas");sv()};
function fabMes(){const x=X();if(!x.fab)return;if(!x.fab.prx)x.fab.prx=S.simMs+30*D;if(S.simMs>x.fab.prx){x.fab.prx+=30*D;gasta(250000,"🏭 Folha e energia da fábrica")}}
// ===== 7) radio/TV =====
W.v70radio=()=>{const x=X();if(x.radio)return;if(!pode(4e6))return;gasta(4e6,"📺 Comprou a Rádio e TV LP");x.radio={};ntf("📺 Agora você tem sua própria emissora: vendas +4% em tudo");sv()};
function radioMes(){const x=X();if(!x.radio)return;if(!x.radio.prx)x.radio.prx=S.simMs+30*D;if(S.simMs>x.radio.prx){x.radio.prx+=30*D;const anun=ri(20,80)*1000;ganha(anun,"📺 Anúncios vendidos na emissora");gasta(60000,"📺 Custos da emissora")}}
// ===== 8) time =====
const RIV=["Genus","Ji-Paraná FC","Real Ariquemes","Vilhenense","Rio Branco FC","Cuiabá EC","Porto Velho EC","Guaporé FC"];
W.v70time=()=>{const x=X();if(x.time)return;if(!pode(6e6))return;gasta(6e6,"⚽ Comprou o time LP Futebol Clube");x.time={v:0,e:0,d:0,forca:50};sv()};
W.v70reforco=()=>{const x=X();if(!x.time)return;if(!pode(500000))return;gasta(500000,"⚽ Contratou reforço para o time");x.time.forca=Math.min(95,x.time.forca+8);sv()};
function time(){const x=X(),t=x.time;if(!t)return;if(!t.prx)t.prx=S.simMs+7*D;if(S.simMs<t.prx)return;t.prx+=7*D;const adv=pk(RIV),r=Math.random()*100;
 let res;if(r<t.forca*.8){t.v++;res="venceu";t.bon=.05;t.bonAte=S.simMs+7*D;ganha(ri(30,120)*1000,"⚽ Bilheteria")}else if(r<t.forca*.8+20){t.e++;res="empatou";t.bon=0}else{t.d++;res="perdeu";t.bon=-.02;t.bonAte=S.simMs+5*D}
 x.jog.unshift(`${dt(S.simMs)} LP FC ${res} do ${adv}`);x.jog=x.jog.slice(0,5);ntf(`⚽ LP FC ${res} do ${adv}`);
 t.sm=(t.sm||0)+1;if(t.sm>=4){t.sm=0;gasta(120000,"⚽ Salários do time");t.forca=Math.max(30,t.forca-2)}}
// ===== 9) ladrao =====
function ladrao(){const x=X();if(!x.lad&&(!x.prxLd||S.simMs>x.prxLd)){const ok=!!x.prxLd;x.prxLd=S.simMs+ri(40,90)*D;if(ok&&at().length){const l=pk(at());x.lad={loja:l.id,nome:nome(),ini:S.simMs,tot:0}}}
 if(x.lad&&!x.lad.av&&S.simMs>x.lad.ini+ri(5,12)*D){x.lad.av=1;ntf(`🕵️ O caixa da ${nl(x.lad.loja)} está dando diferença... alguém pode estar desviando`)}}
W.v70inv=()=>{const x=X(),l=x.lad;if(!l)return;if(!pode(20000))return;gasta(20000,"🕵️ Auditoria/detetive");if(Math.random()<.85){const rec=l.tot*.5;S.lcx[l.loja]=(S.lcx[l.loja]||0)+rec;ntf(`🚔 Pego! O gerente ${l.nome} desviou ${R$(l.tot)}. Demitido por justa causa, recuperou ${R$(rec)}`);x.lad=null}else ntf("🕵️ Investigação não achou nada... ainda");sv()};
// ===== 10) processos =====
function processos(){const x=X();if(!x.prxP||S.simMs>x.prxP){const ok=!!x.prxP;x.prxP=S.simMs+ri(25,60)*D;if(ok)x.proc.push({id:Date.now(),n:nome(),mot:pk(["horas extras não pagas","assédio moral","acidente de trabalho","desvio de função","demissão sem aviso"]),v:ri(20,250)*1000,ate:S.simMs+15*D})}
 x.proc=x.proc.filter(p=>{if(p.fim)return S.simMs<p.fim+20*D;if(S.simMs>p.ate){W.v70proc(p.id,"juiz",1)}return true})}
W.v70proc=(id,op,auto)=>{const p=X().proc.find(z=>z.id===id);if(!p||p.fim)return;p.fim=S.simMs;
 if(op==="acordo"){const v=p.v*.5;gasta(v,`⚖️ Acordo trabalhista com ${p.n}`);p.res="acordo "+R$(v)}
 else{if(Math.random()<.5){gasta(15000,"⚖️ Advogado");p.res="você ganhou"}else{const v=p.v*1.6+15000;gasta(v,`⚖️ Condenação trabalhista (${p.n})`);p.res="perdeu "+R$(v)}ntf(`⚖️ Processo de ${p.n}: ${p.res}`)}
 if(!auto)sv()};
// ===== 11) caloteiros =====
function calote(){const x=X();if(!x.prxCa||S.simMs>x.prxCa){const ok=!!x.prxCa;x.prxCa=S.simMs+ri(8,20)*D;if(ok&&at().length&&x.cal.filter(c=>!c.fim).length<6){const l=pk(at());x.cal.push({id:Date.now(),n:nome(),loja:l.id,v:ri(3,60)*1000});S.lcx[l.id]=(S.lcx[l.id]||0)-0;ntf(`💸 Cliente ${x.cal[x.cal.length-1].n} não pagou ${R$(x.cal[x.cal.length-1].v)} na ${nl(l.id)}`)}}
 x.cal.forEach(c=>{if(c.ac&&!c.fim&&S.simMs>c.ac.ate){c.fim=1;if(Math.random()<c.ac.p){S.lcx[c.loja]=(S.lcx[c.loja]||0)+c.v;c.res="✅ pagou";ntf(`💰 ${c.n} pagou a dívida de ${R$(c.v)}`)}else c.res="❌ não pagou"}});x.cal=x.cal.slice(-12)}
W.v70cob=(id,k)=>{const c=X().cal.find(z=>z.id===id);if(!c||c.ac)return;const op={lig:[0,3,.3,"📞 Ligação"],prot:[2000,15,.6,"📜 Protesto em cartório"],ser:[500,30,.75,"🔴 Serasa"]}[k];if(op[0]){if(!pode(op[0]))return;gasta(op[0],op[3])}c.ac={k:op[3],ate:S.simMs+op[1]*D,p:op[2]};sv()};
// ===== 12) agenda =====
function agenda(){const a=X().ag;if(a.d!==dia()){a.d=dia();a.h=3}}
W.v70ag=(k,id)=>{const x=X(),a=x.ag;agenda();if(a.h<1)return toast("Sem tempo hoje! Volta amanhã");a.h--;
 if(k==="reun"){x.bo[id]={f:.06,ate:S.simMs+7*D};ntf(`👔 Reunião com a equipe da ${nl(id)}: vendas +6% por 7 dias`)}
 if(k==="visita"){x.bo[id]={f:.1,ate:S.simMs+3*D};ntf(`🚶 Você visitou a ${nl(id)}: equipe animada, +10% por 3 dias`)}
 if(k==="evento"){gasta(5000,"🥂 Evento de networking");if(Math.random()<.4&&S.v69){(S.v69.ofV=S.v69.ofV||[]).push({id:Date.now(),n:pk(["Construtora Madeira-Mamoré","Agro Chapada","Frigorífico Pantanal","Mineradora Rondônia"]),mes:ri(15,50)*10000,desc:ri(4,10),ate:S.simMs+5*D});ntf("🥂 No evento você conheceu um possível cliente VIP (veja na Sala do Chefe)")}else ntf("🥂 Evento legal, mas sem negócio novo")}
 if(k==="banco"){ntf("🏦 Reunião no banco: "+pk(["gerente prometeu taxa menor","nada de novo","conseguiu limite maior"]))}
 sv()};
// ===== tela =====
function card(){const x=X();agenda();const ls=at();const opt=ls.map(l=>`<option value="${l.id}">${nl(l.id)}</option>`).join("");let h="";
 h+=`<div class="card"><h3>📅 Sua agenda de hoje – ${x.ag.h}/3 horas livres</h3><select id="v70l">${opt}</select><br><button class="b" onclick="v70ag('reun',+v70l.value)">👔 Reunião com equipe</button> <button class="b" onclick="v70ag('visita',+v70l.value)">🚶 Visitar loja</button> <button class="b" onclick="v70ag('evento')">🥂 Evento networking (R$5k)</button> <button class="b" onclick="v70ag('banco')">🏦 Reunião no banco</button></div>`;
 const p=x.pol;h+=`<div class="card"><h3>🗳️ Política</h3>${p.pref&&S.simMs<p.pref.ate?`<p>${p.pref.eu?"Você é PREFEITO":"Seu aliado é prefeito"} de <b>${p.pref.cid}</b> até ${dt(p.pref.ate)}</p>`:""}${p.esc&&S.simMs<p.esc?`<p style="color:#e74c3c">Escândalo em andamento até ${dt(p.esc)}</p>`:""}<button class="b" onclick="v70doa()">Doar para campanha (R$ 500 mil)</button> <button class="b" onclick="v70cand()">Se candidatar a prefeito (R$ 2 mi)</button></div>`;
 h+=`<div class="card"><h3>📰 Imprensa</h3>${x.imp.slice(0,5).map(m=>`<div>${m.boa?"🟢":"🔴"} ${dt(m.t)} – ${m.tit} ${!m.boa&&!m.resp&&S.simMs<m.ate?`<button class="b" onclick="v70resp(${m.id})">Responder (R$50k)</button>`:""}</div>`).join("")||"<p class='muted'>Nada ainda</p>"}<button class="b" onclick="v70asses()">${x.asses?"Cancelar assessoria":"Contratar assessoria de imprensa (R$40k/mês)"}</button></div>`;
 h+=`<div class="card"><h3>🏭 Fábrica própria</h3>${x.fab?"<p>Fábrica LP funcionando: +8% de margem em todas as vendas (custo R$ 250 mil/mês)</p>":`<button class="b" onclick="v70fab()">Construir fábrica – R$ 15 milhões</button>`}</div>`;
 h+=`<div class="card"><h3>📺 Rádio e TV</h3>${x.radio?"<p>Emissora LP no ar: +4% em vendas e renda com anúncios</p>":`<button class="b" onclick="v70radio()">Comprar emissora – R$ 4 milhões</button>`}</div>`;
 h+=`<div class="card"><h3>⚽ Time de futebol</h3>${x.time?`<p>LP FC – força ${x.time.forca} · ${x.time.v}V ${x.time.e}E ${x.time.d}D</p>${x.jog.map(j=>`<div>${j}</div>`).join("")}<button class="b" onclick="v70reforco()">Contratar reforço (R$ 500 mil)</button>`:`<button class="b" onclick="v70time()">Comprar time – R$ 6 milhões</button>`}</div>`;
 if(x.lad&&x.lad.av)h+=`<div class="card" style="border:2px solid #e67e22"><h3>🕵️ Desvio de dinheiro</h3><p>O caixa da <b>${nl(x.lad.loja)}</b> está com diferença.</p><button class="b r" onclick="v70inv()">Investigar (R$ 20 mil)</button></div>`;
 const pa=x.proc.filter(z=>!z.fim);h+=`<div class="card"><h3>⚖️ Processos trabalhistas</h3>${pa.map(z=>`<div>${z.n} – ${z.mot} – pede ${R$(z.v)} <button class="b" onclick="v70proc(${z.id},'acordo')">Acordo (${R$(z.v*.5)})</button> <button class="b" onclick="v70proc(${z.id},'juiz')">Ir ao juiz</button></div>`).join("")||""}${x.proc.filter(z=>z.fim).map(z=>`<div class="muted">${z.n}: ${z.res}</div>`).join("")}${!x.proc.length?"<p class='muted'>Nenhum</p>":""}</div>`;
 h+=`<div class="card"><h3>💸 Clientes caloteiros</h3>${x.cal.map(c=>`<div>${c.n} – ${R$(c.v)} (${nl(c.loja)}) ${c.res?c.res:c.ac?`· ${c.ac.k} até ${dt(c.ac.ate)}`:`<button class="b" onclick="v70cob(${c.id},'lig')">📞 Ligar</button> <button class="b" onclick="v70cob(${c.id},'prot')">📜 Protestar (R$2k)</button> <button class="b" onclick="v70cob(${c.id},'ser')">🔴 Serasa (R$500)</button>`}</div>`).join("")||"<p class='muted'>Nenhum</p>"}</div>`;
 return h}
let inst=false;function instala(){if(inst||typeof V==="undefined"||!V.chefe)return;inst=true;const o=V.chefe;V.chefe=function(){const a=o.apply(this,arguments);let c="";try{c=card()}catch(e){console.warn(e)}return a+c};try{render()}catch(e){}}
setTimeout(()=>{wrap();instala()},16000);
setInterval(()=>{try{if(typeof S==="undefined"||!S||!S.lojas||!S.ecx)return;wrap();imprensa();fabMes();radioMes();time();ladrao();processos();calote();agenda()}catch(e){console.warn("v70",e)}},1000);
})();
