(function(root){
function calcular(e,p,f,tabela){
 const n=(o,k)=>{const x=o[k];if(x===''||x==null||!Number.isFinite(Number(x))||Number(x)<0)throw Error('Preencha os campos numéricos com valores não negativos.');return Number(x)};
 const E=k=>n(e,k),P=k=>n(p,k); const q=P(5),falha=P(10),rbt=E(7),fator=rbt?E(8)/rbt:0;
 if(!Number.isInteger(q)||q<1||falha>=1||E(14)<=0||E(17)<=0||E(20)<=0||E(13)>E(12))throw Error('Verifique quantidade, falhas, vida útil, capacidade e valor residual.');
 let anexo=f.anexo==='Fator R'?(fator>=.28?'III':'V'):f.anexo, das=0;
 if(e[6]==='Simples'){if(rbt<=0||rbt>3600000)throw Error('Simples: RBT12 fora da faixa automatizada (até R$ 3,6 milhões). Consulte o contador.');const row=tabela.find(r=>rbt<=r[0]),i=['I','II','III','IV','V'].indexOf(anexo)*2+1;if(i<1)throw Error('Anexo inválido');das=(rbt*row[i]-row[i+1])/rbt;}
 const extra=Object.values(f.taxas).reduce((s,v)=>s+n({v},'v'),0), trib=das+extra, taxas=E(26)+E(27), margem=E(25);
 if(trib+taxas+margem>=1)throw Error('Tributos, taxas e margem devem somar menos de 100%.');
 const massa=q*(P(6)+P(7))*(1+P(9))/(1-falha), horas=q*P(11)/(1-falha), kwh=horas*E(11)/1000, trabalho=P(16)+P(17)+q*P(18);
 const itens={'Filamento':massa*P(8)/1000,'Energia':kwh*E(10),'Depreciação':horas*(E(12)-E(13))/E(14),'Manutenção e consertos':horas*(E(15)+E(16))/E(17),'Mão de obra':trabalho*E(21),'Rateio geral':trabalho*(E(18)+(e[6]==='MEI'?E(19):0))/E(20),'Outros materiais':q*P(12),'Aquisição':q*P(13),'Embalagem':q*P(14),'Entrega':P(15),'Outros custos':P(19),'Taxa fixa':P(20),'Créditos recuperáveis':-P(21)};
 const custo=Object.values(itens).reduce((s,v)=>s+v,0);if(custo<0)throw Error('Créditos superiores aos custos.');const minimo=custo/(1-trib-taxas),sugerido=custo/(1-trib-taxas-margem),unitario=Math.ceil(sugerido/q*100)/100,receita=unitario*q,impostos=receita*trib,comercial=receita*taxas,lucro=receita-impostos-comercial-custo;
 return {itens,massa,horas,kwh,fator,anexo,das,trib,custo,minimo,sugerido,unitario,receita,impostos,comercial,lucro,margem:receita?lucro/receita:0,markup:custo?receita/custo:0};
}
root.calcular=calcular;if(typeof module!=='undefined')module.exports={calcular};
})(globalThis);
