// v72: botoes novos (v69/v70/v71) usam o dinheiro de todo o grupo (caixa das empresas + caixa das lojas), nao so da Lubriporto
(function(){const W=window;
const MZ=()=>(typeof EMP!=="undefined"&&EMP.LP)?"LP":Object.keys(S.ecx||{})[0];
function total(){let t=0;for(const k in S.ecx)t+=Math.max(0,+S.ecx[k]||0);for(const k in S.lcx)t+=Math.max(0,+S.lcx[k]||0);return t}
function wrapF(n){const f=W[n];if(typeof f!=="function"||f._v72)return;const g=function(){const m=MZ();const real=+S.ecx[m]||0;const tot=total()-Math.max(0,real)+real;S.ecx[m]=tot;let r;try{r=f.apply(this,arguments)}finally{const depois=+S.ecx[m]||0;let gasto=tot-depois;S.ecx[m]=real;
 if(gasto<0){S.ecx[m]+=-gasto}else if(gasto>0){const usa=(o,k)=>{const v=Math.max(0,+o[k]||0);const t=Math.min(v,gasto);o[k]=(+o[k]||0)-t;gasto-=t};
  usa(S.ecx,m);for(const k in S.ecx){if(gasto<=0)break;if(k!==m)usa(S.ecx,k)}
  const ls=Object.keys(S.lcx).sort((a,b)=>(S.lcx[b]||0)-(S.lcx[a]||0));for(const k of ls){if(gasto<=0)break;usa(S.lcx,k)}
  if(gasto>0)S.ecx[m]-=gasto}
 try{save()}catch(e){}try{render()}catch(e){}}return r};g._v72=1;W[n]=g}
function aplica(){Object.keys(W).filter(k=>/^v(69|70|71)[a-zA-Z]/.test(k)).forEach(wrapF)}
setInterval(()=>{try{if(typeof S==="undefined"||!S||!S.ecx)return;aplica()}catch(e){console.warn("v72",e)}},2000);
})();
