'use strict';
// Exercício baseado no aplicativo Venda em Dia do próprio Labs.
(()=>{
function decidir(status,data,hoje){
 if(status==='Não contatar')return ['Não contatar','stop'];
 if(status==='Respondido')return ['Já respondido',''];
 if(status==='Fechado')return ['Encerrado',''];
 if(status!=='Aberto'||!data)return ['Conferir dados',''];
 if(data>hoje)return ['Aguardar',''];
 return [data===hoje?'Hoje':'Em atraso','go'];
}
const el=id=>document.getElementById(id);
function date(n){let d=new Date();d.setDate(d.getDate()+n);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
const hoje=date(0), exemplos=[
 ['Bia','Aberto',0,'Oi, Bia! Você pediu duas opções de entrega. Posso te passar os prazos atualizados?'],
 ['Isa','Aberto',-1,'Oi, Isa! Fiquei de retornar sobre o orçamento. Ficou alguma dúvida que eu possa esclarecer?'],
 ['Caio','Aberto',2,'Oi, Caio! Podemos retomar o orçamento que combinamos de revisar?'],
 ['Lia','Não contatar',-2,'']
];
let filtro=false;
function refresh(){
 let n=0;
 for(let [i,[nome,s,d,msg]] of exemplos.entries()){
 let [txt,cls]=decidir(el('s'+i).value,el('d'+i).value,hoje);
 if(i===3){txt='Não contatar';cls='stop'}
 let ok=cls==='go';n+=Number(ok);el('a'+i).hidden=filtro&&!ok;
 el('b'+i).textContent=txt;el('b'+i).className='badge '+cls;
 el('p'+i).textContent=ok?msg:i===3?'Lia pediu para não receber mensagens. Respeite a escolha dela.':'';
 el('p'+i).hidden=!ok&&i!==3;
 }
 el('total').innerHTML='<strong>'+n+' de 4</strong> '+(n===1?'orçamento para revisar.':'orçamentos para revisar.');
 el('all').setAttribute('aria-pressed',!filtro);el('due').setAttribute('aria-pressed',filtro);
 const pendente=i=>el('b'+i).classList.contains('go');
 const row=exemplos.findIndex((_,i)=>pendente(i));
 const guia=el('s0').value==='Não contatar'?'Bia pediu para não receber contato. ':el('s0').value==='Fechado'?'O pedido da Bia foi encerrado. ':'';
 el('next').textContent=guia+(n===0?'Nenhum retorno vence agora. Confira os demais pedidos em Todos.':
 pendente(0)?'Marque a situação da Bia como “Respondido”.':
 pendente(1)?'A Isa ainda espera. Quem assume esse retorno e até que horas?':
 'Ainda há um retorno pendente para '+exemplos[row][0]+'.');
 el('due').textContent='Só retornos ('+n+')';
}
function init(){
 filtro=true;el('cards').innerHTML=exemplos.map(([nome,s,d],i)=>`<article id="a${i}"><div class="head"><h2>${nome}</h2><span class="badge" id="b${i}"></span></div><div class="row"><label>Data do retorno<input aria-label="Data do retorno de ${nome}" id="d${i}" type="date" value="${date(d)}" ${i===3?'disabled':''}></label><label>Situação<select aria-label="Situação de ${nome}" id="s${i}" ${i===3?'disabled':''}>${['Aberto','Respondido','Fechado','Não contatar'].map(v=>'<option '+(v===s?'selected':'')+'>'+v+'</option>').join('')}</select></label></div><p class="note" id="p${i}"></p></article>`).join('');refresh()
}
el('clock').textContent='Hoje, '+hoje.split('-').reverse().join('/');
el('cards').onchange=refresh;el('all').onclick=()=>{filtro=false;refresh()};el('due').onclick=()=>{filtro=true;refresh()};el('reset').onclick=init;init()
})();
