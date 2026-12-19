// v75: remove o Centrão do jogo (fecha a loja, demite a equipe, passa o caixa pra Lubriporto)
(function(){
function rm(){try{if(typeof S==="undefined"||!S||!S.lojas)return setTimeout(rm,1500);if(S.v75ok)return;S.v67ok=1;
 const ids=S.lojas.filter(l=>l&&(l.emp==="CT"||/centr[aã]o/i.test(l.nome||""))).map(l=>l.id);let din=0;
 ids.forEach(id=>{const l=S.lojas[id];din+=Math.max(0,S.lcx[id]||0);S.lcx[id]=0;l.encerrada=true});
 din+=Math.max(0,(S.ecx&&S.ecx.CT)||0);if(S.ecx)delete S.ecx.CT;
 const n=(S.func||[]).filter(f=>ids.includes(f.loja)).length;S.func=(S.func||[]).filter(f=>!ids.includes(f.loja));
 const m=(typeof EMP!=="undefined"&&EMP.LP)?"LP":Object.keys(S.ecx||{})[0];if(din)S.ecx[m]=(S.ecx[m]||0)+din;
 S.v75ok=1;try{log(`🗑️ Centrão removido do grupo: ${ids.length} loja(s) fechada(s), ${n} funcionário(s) desligado(s)${din?", "+R$(din)+" passados pra Lubriporto":""}`)}catch(e){}
 try{toast("Centrão removido do jogo")}catch(e){}try{save()}catch(e){}try{render()}catch(e){}}catch(e){console.warn("v75",e)}}
setTimeout(rm,5000);
})();
