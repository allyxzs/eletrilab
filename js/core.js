/* EletriLab: núcleo independente da interface. Unidades internas no SI. */
(function(root){
'use strict';
const positive=(x,name)=>{if(!Number.isFinite(x)||x<=0)throw new Error(`${name} deve ser maior que zero e finito.`);return x;};
const finite=(x)=>{if(!Number.isFinite(x)||x<=0)throw new Error('Resultado fora do intervalo numérico. Use valores menos extremos.');return x;};
function ohm(a,b){
 const keys=Object.keys(a);if(keys.length!==1||Object.keys(b).length!==1)throw new Error('Informe duas grandezas.');
 const k=keys[0], l=Object.keys(b)[0];if(k===l||![k,l].every(x=>['V','I','R','P'].includes(x)))throw new Error('Escolha grandezas diferentes.');
 const v={...a,...b};Object.entries(v).forEach(([n,x])=>positive(x,n));
 let V=v.V,I=v.I,R=v.R,P=v.P;
 if(V!==undefined&&I!==undefined)R=V/I;
 else if(V!==undefined&&R!==undefined)I=V/R;
 else if(I!==undefined&&R!==undefined)V=I*R;
 else if(V!==undefined&&P!==undefined){I=P/V;R=V/I;}
 else if(I!==undefined&&P!==undefined){V=P/I;R=V/I;}
 else if(R!==undefined&&P!==undefined){I=Math.sqrt(P/R);V=I*R;}
 if(R===undefined)R=V/I;
 P=V*I;[V,I,R,P].forEach(finite);return {V,I,R,P};
}
function circuit(voltage,resistors,mode='series'){
 positive(voltage,'Tensão');if(!Array.isArray(resistors)||resistors.length<1||resistors.length>6)throw new Error('Use entre 1 e 6 resistores.');
 resistors.forEach(r=>positive(r,'Resistência'));if(!['series','parallel','mixed'].includes(mode))throw new Error('Associação inválida.');
 if(mode==='mixed'&&resistors.length<3)throw new Error('O circuito misto precisa de pelo menos 3 resistores.');
 const parallel=rs=>{const min=Math.min(...rs);return min/rs.reduce((s,r)=>s+min/r,0);};
 const req=mode==='series'?resistors.reduce((s,r)=>s+r,0):mode==='parallel'?parallel(resistors):resistors[0]+parallel(resistors.slice(1));
 const current=voltage/req;finite(req);finite(current);
 const branches=resistors.map((r,i)=>{
 const v=mode==='series'||(mode==='mixed'&&i===0)?current*r:mode==='parallel'?voltage:current*parallel(resistors.slice(1));
 const a=v/r,p=v*a;[v,a,p].forEach(finite);return {R:r,V:v,I:a,P:p};
 });const power=finite(voltage*current);return {R:req,I:current,V:voltage,P:power,branches};
}
function energy(power,hours,days,tariff){
 positive(power,'Potência');if(!Number.isFinite(hours)||hours<=0||hours>24)throw new Error('Use mais de 0 e até 24 horas por dia.');
 if(!Number.isInteger(days)||days<1||days>366)throw new Error('Use de 1 a 366 dias inteiros.');
 if(!Number.isFinite(tariff)||tariff<0)throw new Error('A tarifa deve ser zero ou positiva.');
 const kwh=finite(power/1000*hours*days),cost=kwh*tariff;if(!Number.isFinite(cost))throw new Error('Custo fora do intervalo numérico.');return {kwh,cost};
}
const scales={p:1e-12,n:1e-9,'µ':1e-6,m:1e-3,'':1,k:1e3,M:1e6,G:1e9};
function convert(value,from,to){if(!Number.isFinite(value)||!(from in scales)||!(to in scales))throw new Error('Conversão inválida.');const result=value*scales[from]/scales[to];if(!Number.isFinite(result)||(value!==0&&result===0))throw new Error('Conversão fora do intervalo numérico.');return result;}
const COLORS={preto:{digit:0,mult:1},marrom:{digit:1,mult:10,tol:1},vermelho:{digit:2,mult:100,tol:2},laranja:{digit:3,mult:1e3},amarelo:{digit:4,mult:1e4},verde:{digit:5,mult:1e5,tol:.5},azul:{digit:6,mult:1e6,tol:.25},violeta:{digit:7,mult:1e7,tol:.1},cinza:{digit:8,mult:1e8,tol:.05},branco:{digit:9,mult:1e9},dourado:{mult:.1,tol:5},prata:{mult:.01,tol:10},nenhuma:{tol:20}};
function colorCode(bands){
 if(!Array.isArray(bands)||![4,5].includes(bands.length))throw new Error('Use 4 ou 5 faixas.');
 const digitCount=bands.length-2, digits=bands.slice(0,digitCount), mult=COLORS[bands[digitCount]], tol=COLORS[bands[digitCount+1]];
 if(digits.some(c=>!COLORS[c]||COLORS[c].digit===undefined))throw new Error('As primeiras faixas precisam ser cores de dígito (preto a branco).');
 if(digits[0]==='preto')throw new Error('A primeira faixa não pode ser preta.');
 if(!mult||mult.mult===undefined)throw new Error('Faixa multiplicadora inválida.');
 if(!tol||tol.tol===undefined)throw new Error('Faixa de tolerância inválida (marrom, vermelho, verde, azul, violeta, cinza, dourado, prata ou nenhuma).');
 const ohms=finite(digits.reduce((s,c)=>s*10+COLORS[c].digit,0)*mult.mult);
 return {ohms,tolerance:tol.tol,min:ohms*(1-tol.tol/100),max:ohms*(1+tol.tol/100)};
}
const E12=[1,1.2,1.5,1.8,2.2,2.7,3.3,3.9,4.7,5.6,6.8,8.2];
function nearestE12(ohms){positive(ohms,'Resistência');const decade=10**Math.floor(Math.log10(ohms));let best=null;for(const d of [decade/10,decade,decade*10])for(const base of E12){const value=base*d;if(best===null||Math.abs(Math.log(value/ohms))<Math.abs(Math.log(best/ohms)))best=value;}return best;}
const api={ohm,circuit,energy,convert,scales,colorCode,nearestE12,COLORS};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Electro=api;
})(typeof globalThis!=='undefined'?globalThis:this);
