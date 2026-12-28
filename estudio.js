'use strict';
const $=s=>document.querySelector(s);
const modal=$('#janela'),content=$('#conteudo'),viewer=$('#ensaio');
const whatsappNumber='553190126383';
const email='iascendelabs@gmail.com';
const profile='https://www.instagram.com/iascende/';
const shop='https://venda-em-dia-kit.agenteempreende26.workers.dev/';
const external='target="_blank" rel="noopener noreferrer"';
const catalogue={
 fila:{
  name:'Venda em Dia',state:'Kit digital · R$ 39',img:['fa'],time:'0:24',app:'fila.html',
  lead:'Veja quais orçamentos pedem uma resposta hoje e quem já pediu para não receber mensagens.',
  story:'Uma confeiteira envia seis orçamentos e precisa decidir a quem responder primeiro. Bia espera uma confirmação. Lia já pediu para encerrar a conversa. Procurar as duas no histórico toda manhã dá trabalho.',
  built:'Na planilha, marcar Bia como “Respondido” reduz a fila de dois para um. Lia fica fora dos retornos. O kit inclui uma planilha para 200 orçamentos e um guia de mensagens.',
  limit:'O vídeo mostra seis exemplos do arquivo. A amostra web usa quatro. Você preenche a planilha e escolhe quando enviar cada mensagem. Não há disparo automático.',
  trial:'Filtre “Só retornos” e marque Bia como “Respondido”. Isa continua na fila.',
  learning:'A regra que respeita a recusa de alguém é tão importante quanto lembrar de responder.',
 },
 limpaki:{
  name:'Limpaki',state:'Aplicativo · Arquivado',img:['lb','lj'],time:'0:21',app:'limpaki/',
  lead:'Acompanhe um pedido de limpeza nas duas telas, da escolha do horário até o aceite da profissional.',
  story:'A cliente escolheu um horário. A profissional ainda precisa confirmar. Entre uma coisa e outra, quem sabe se o serviço vai acontecer?',
  built:'A busca por bairro leva ao perfil. No exemplo, passar de quatro para cinco horas muda o total de R$ 160 para R$ 200. A profissional abre a solicitação, aceita e a cliente vê a mudança no histórico.',
  limit:'Versão isolada do aplicativo original com perfis fictícios. O pedido vale até você fechar o teste. Não há contratação nem cobrança.',
  trial:'Abra o perfil de Ana, agende e troque para “Ver como diarista”. Aceite o pedido e volte à visão da cliente.',
  learning:'Para testar uma agenda, precisamos acompanhar a mesma reserva nos dois lados. Uma tela de confirmação sozinha deixa metade da pergunta em aberto.'
 },
 hub:{
  name:'Harmonize Hub',state:'Protótipo · Revisão de IA',img:['ha'],time:'0:17',app:'hub/',
  lead:'Confira uma divergência entre o rascunho de um atendimento e a quantidade disponível em estoque.',
  story:'Um rascunho indica 36 unidades de um material. O estoque mostra 35. Qual dos dois números precisa ser revisto?',
  built:'Reunimos a transcrição, o cadastro sugerido e os materiais em uma tela de revisão. Na simulação, mudar de 36 para 35 retira o aviso. A quantidade correta ainda depende de conferência.',
  limit:'Rascunhos fixos e dados fictícios. Sem IA ao vivo, áudio real, prontuário conectado ou baixa de estoque. O botão final de gravação está inativo.',
  trial:'Abra a primeira revisão. Em “Consumo de materiais”, reduza 36 para 35. O alerta desaparece. Para sair, use “Cancelar”.',
  learning:'A IA pode sugerir um registro. A pessoa precisa enxergar a fonte, a divergência e o que vai mudar antes de confirmar.'
 },
 cotacoes:{
  name:'Cotações',state:'Simulador · Compras',img:['ca'],time:'0:15',app:'cotacoes.html',
  lead:'Compare o custo de comprar 100 kg quando o fornecedor muda o tamanho do saco, o frete ou o pedido mínimo.',
  story:'Um saco por R$ 23 parece mais barato que outro de R$ 40. Mas o primeiro vem com 25 kg e o segundo com 50 kg.',
  built:'Para comprar 100 kg, quatro sacos de R$ 23 custam R$ 92. Dois de R$ 40 saem por R$ 80. O simulador também inclui frete e pedido mínimo.',
  limit:'Exemplos de cálculo com produtos equivalentes. Os números ilustram a comparação e não representam economia obtida por um cliente.',
  trial:'Troque o exemplo de “Embalagem menor” para “Economia efetiva” e depois altere o frete.',
  learning:'Primeiro fixamos a quantidade necessária. Só então faz sentido comparar as ofertas. Uma conta aberta permite conferir cada parcela.'
 },
 painel:{
  name:'Painel Financeiro',state:'Ferramenta pessoal · Dados',img:['pa'],time:'0:15',app:'painel.html',
  lead:'Abra uma categoria de gastos e descubra qual cobrança explica o aumento de um mês para o outro.',
  story:'As assinaturas passaram de R$ 90 para R$ 240. O gráfico aponta o aumento, mas qual lançamento explica os R$ 150 a mais?',
  built:'O filtro separa as despesas por tipo. A linha de assinaturas abre os lançamentos. No exemplo, uma renovação anual de R$ 150 aparece ao lado de duas mensalidades que somam R$ 90.',
  limit:'O modelo do painel pessoal foi adaptado para comparar dois meses fictícios. A versão de teste funciona sem conexão bancária.',
  trial:'Filtre “Discricionário” e abra “Assinaturas” para conferir os três lançamentos.',
  learning:'O indicador só resolve metade da tarefa. Fica muito mais fácil conferir uma variação quando o detalhe que a explica está a um clique.'
 }
};
const site={name:'Site para um produto',state:'Serviço · Página sob medida',time:'0:14',
 story:'Seu cliente entende o que está comprando? Na página do Venda em Dia, ele consegue filtrar os retornos e mudar uma situação antes de escolher o kit.',
 built:'O projeto inicial inclui uma página, a sequência de uso com imagens fornecidas, perguntas frequentes, um canal de contato e uma revisão.',
 limit:'Demonstrações interativas como esta, integrações, domínio e hospedagem são orçados à parte. Preço e prazo dependem dos materiais e do escopo.',
 learning:'A amostra começa com uma pergunta do comprador. Ele faz uma escolha e vê a consequência na hora.'};
const arrow='<span aria-hidden="true">↗</span>';
const examples={
 fila:{
  title:'Venda em Dia · Retornos',figure:'2 <em>→</em> 1',
  test:'Um dos nossos testes com IA começa pela exceção. Quando insistir seria um erro? Lia pediu para parar. Mesmo com prazo vencido, ela fica fora. Marque Bia como “Respondido” e veja se a fila fica só com Isa.',
  decision:'Quem atende confere a mensagem e decide se envia. A fila só organiza os retornos.',
  action:'Testar a fila'
 },
 hub:{
  title:'Harmonize Hub · Unidades',figure:'36 <em>≠</em> 35',
  test:'O rascunho simulado da IA indica 36 unidades usadas. O estoque mostra 35. Troque 36 por 35 no protótipo e o alerta vai sumir.',
  decision:'O alerta sumiu. A conta está certa? Só quem conferir o consumo real pode confirmar o registro.',
  action:'Revisar o rascunho'
 },
 cotacoes:{
  title:'Cotações · Pedido mínimo',figure:'100 <em>→</em> 150 kg',
  test:'Você precisa de 100 kg. O fornecedor mais barato por saco exige três de 50 kg. Em “Quantidade mínima”, o total chega a R$ 96, acima dos R$ 80 da referência.',
  decision:'O simulador faz a conta. Quem compra decide se os 50 kg extras têm utilidade.',
  action:'Comparar os preços'
 },
 atendimento:{
  title:'Atendimento · Falha simulada',figure:'Pago <em>≠</em> em aberto',
  test:'Uma cobrança já está na fila quando o pagamento entra. No ensaio, o assistente ignora a mudança e cobra de novo. É a falha que queremos detectar.',
  decision:'O fluxo deve conferir o pedido antes do envio e cancelar a cobrança. Uma pessoa revisa o teste antes de liberar o atendimento.',
  action:'Ler os quatro testes'
 }
};
const exampleButtons=document.querySelectorAll('[data-example]');
function showExample(id){
 const item=examples[id];
 exampleButtons.forEach(button=>button.setAttribute('aria-pressed',String(id===button.dataset.example)));
 $('#amostra').innerHTML=`<div class="sample">
  <div class="eyebrow">${item.title}</div>
  <div class="figure ${id}">${item.figure}</div>
  <p>${item.test}</p><p class="decision">${item.decision}</p>
  <a class="text" href="#testar/${id}/historia">${item.action} ${arrow}</a>
 </div>`;
}
exampleButtons.forEach(button=>button.addEventListener('click',()=>showExample(button.dataset.example)));
if($('#amostra'))showExample('fila');
const keys=Object.keys(catalogue);
function drawCards(filter='todos'){
 const data=keys.filter(k=>filter==='todos'||(filter==='produto')===(k==='fila'));
 $('#colecao').innerHTML=data.map(k=>{
  const a=catalogue[k];
  return `<article class="project ${k==='fila'?'product':''}">
   <a class="cover ${k}" href="#${k}" aria-label="Assistir ao vídeo de ${a.name}, ${a.time}">
    <span class="shot">${a.img.map(img=>'<img src="media/'+img+'.webp" alt="">').join('')}</span><span class="duration">${a.time}</span></a>
   <div class="category">${a.state}</div><h3><a href="#${k}">${a.name}</a></h3><p>${a.lead}</p>
   <div class="links"><a href="#testar/${k}" aria-label="Testar ${a.name}">Testar agora ${arrow}</a>${k==='fila'?'<a href="rotina.html">Para equipes '+arrow+'</a><a href="'+shop+'" '+external+'>Ver kit de R$ 39 '+arrow+'</a>':'<a href="#'+k+'">Ver projeto '+arrow+'</a>'}</div>
  </article>`;
 }).join('')+`<article class="pitch"><div><img src="assets/sinal.svg" width="56" height="31" alt=""><h3>Seu produto <i>em uma página.</i></h3></div><p>Veja como uma demonstração simples ajuda o visitante a entender o que está comprando.</p><a class="btn light" href="#site">Ver exemplo em 14 s ${arrow}</a></article>`;
}
if($('#colecao'))drawCards();
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
 drawCards(btn.dataset.filter);
}));
const movie=k=>`<video preload="metadata" aria-label="Demonstração com textos na tela, sem som" autoplay muted playsinline controls poster="media/${k}-poster.jpg" src="media/${k}.mp4">Seu navegador não suporta vídeo. <a href="media/${k}.mp4">Abrir o vídeo</a>.</video>`;
const kitLink=`<a class="btn light" href="${shop}" ${external}>Ver o kit de R$ 39 ${arrow}</a>`;
function showProject(id){
 const s=id==='site',a=s?site:catalogue[id],demo=s?'fila':id;
 const first=s?'<a href="#orcamento/site" class="btn blue">Orçar meu site '+arrow+'</a>':`<a href="#testar/${demo}" class="btn blue">Testar agora ${arrow}</a>`;
 const next=s?'<a class="text" href="#testar/fila/site">Experimentar a fila '+arrow+'</a>':id==='fila'?kitLink:`<a class="text" href="#interesse/${id}">Tenho interesse no projeto ${arrow}</a>`;
 content.innerHTML=`<div class="case">${movie(id)}<div class="bodycopy">
  <div class="clipid">${a.state} · ${a.time}</div><h2 id="titulo">${a.name}</h2>
  <p>${a.story}</p><div class="row">${first}${next}</div>
  <h3>${s?'O que está incluído':'O que construímos'}</h3><p>${a.built}</p><p class="limite">${a.limit}</p>
  <h3>O que aprendemos</h3><p>${a.learning}</p>
  ${!s&&id!=='fila'?'<a class="text" href="#orcamento/app/'+id+'">Orçar uma solução parecida '+arrow+'</a>':''}
  </div></div>`;
}
const study={name:'Quatro testes de atendimento',trial:'Falhas simuladas e critérios para verificar a resposta de um assistente.',app:'atendimento.html'};
function showTrial(id,via){
 const pitch=id==='fila'&&via==='site';
 const minimum=id==='cotacoes'&&via==='historia';
 const a=id==='atendimento'?study:catalogue[id];
 const instruction=minimum?'O pedido mínimo de 3 sacos leva a 150 kg por R$ 96. Mude o mínimo para 2 e veja o impacto no custo.':a.trial;
 const demoPath=a.app+(minimum?'?exemplo=minimo':'');
 modal.className='stage';
 const dest=via==='historia'?'#historia':pitch?'#site':id==='atendimento'?'#caderno':'#'+id;
 const link=via==='historia'&&id==='atendimento'?'<a href="#historia">Voltar à história</a>':pitch?'<a class="btn light" href="#orcamento/site">Orçar meu site '+arrow+'</a>':id==='fila'?kitLink:id==='atendimento'?'<a href="#caderno">Voltar ao caderno</a>':`<a href="#interesse/${id}">Tenho interesse ${arrow}</a>`;
 content.innerHTML=`<div class="toolbar"><div><h2 id="titulo">${a.name}</h2><p>${instruction}</p></div>${link}</div>
 `;
 if(viewer.dataset.demo!==id||viewer.dataset.path!==demoPath){
  viewer.innerHTML=`<iframe title="${a.name} com dados fictícios" src="apps/${demoPath}" referrerpolicy="no-referrer"></iframe>`;
  viewer.dataset.demo=id;viewer.dataset.path=demoPath;
 }
 viewer.hidden=false;
 return dest;
}
const services={geral:'Escolha o serviço ou conte sua ideia',rotina:'Retorno de orçamentos',site:'Site para um produto',app:'Aplicativo sob medida',mensal:'Acompanhamento mensal'};
const draft={
 geral:'Oi, Adriano! Quero um orçamento do Labs. Minha ideia é ___. Podemos falar sobre o projeto?',
 rotina:'ROTINA · Oi, Adriano! Quero conhecer o piloto pago para organizar os retornos da minha equipe. Podemos conversar sobre preço e prazo?',
 site:'SITE · Oi, Labs! Quero um orçamento para uma página. Meu produto é ___. Quero que a pessoa consiga ___. Preciso da página até ___.',
 app:'APP · Oi, Labs! Quero orçar um aplicativo. Hoje eu faço ___ usando ___. A etapa que mais toma tempo é ___.',
 mensal:'MENSAL · Oi, Labs! Já tenho uma página e quero avaliar um acompanhamento mensal. O resultado que quero acompanhar é ___. Como funcionam os testes e o orçamento?'
};
// Drafts are kept only while this page is open, isolated by service and example.
const drafts=new Map();
function contact(interest,id,from){
 modal.className='message';
 const service=Object.hasOwn(services,id)?id:'geral';
 const proj=catalogue[interest?id:from];
 const heading=interest?'Interesse em '+proj.name:'Pedir orçamento';
 const hasWhatsapp=/^[1-9]\d{7,14}$/.test(whatsappNumber);
 content.innerHTML=`<div class="contact"><div class="clipid">IAscende Labs · Contato</div>
 <h2 id="titulo">${heading}</h2><p class="hint">${interest?'Esse projeto é uma demonstração. Conte o que seria útil no seu dia a dia.':'A conversa inicial é gratuita. Você recebe escopo, preço e prazo antes de decidir.'}</p>
 ${interest?'':'<label>Serviço<select id="tipo">'+Object.entries(services).map(([k,n])=>'<option value="'+k+'">'+n+'</option>').join('')+'</select></label>'}
 <label for="rascunho">Sua mensagem</label><textarea id="rascunho" maxlength="900" rows="5" aria-describedby="aviso"></textarea>
 <p class="feedback" id="aviso">Edite o texto sem incluir dados sensíveis. Ao escolher um canal, você abre um rascunho e decide quando enviar.</p>
 <div class="row channels">
 ${hasWhatsapp?'<button class="btn blue" id="whatsapp" type="button">WhatsApp '+arrow+'</button>':''}
 <button class="btn ${hasWhatsapp?'light':'blue'}" id="email" type="button">E-mail ${arrow}</button>
 <button class="text" id="gmail" type="button">Abrir no Gmail ${arrow}</button>
 </div>
 <p class="mailbox">${email}</p>
 ${hasWhatsapp?'<p class="mailbox">No WhatsApp, você fala com Adriano Fructuoso, fundador do Labs.</p>':''}
 <div class="direct">
 <p class="hint">Prefere o Instagram? Copie a mensagem e cole no Direct do @iascende.</p>
 <div class="row"><button class="text" id="copiar" type="button">Copiar mensagem</button><a class="text" href="${profile}" ${external}>Abrir Instagram ${arrow}</a></div>
 </div>
 <div role="status" aria-live="polite" class="feedback" id="resultado"></div></div>`;
 const area=$('#rascunho'), status=$('#resultado');
 let current=service;
 const draftKey=()=>interest?'interesse/'+id:current+(proj&&current==='app'?'/'+from:'');
 const update=kind=>{
   if(!interest)$('#titulo').textContent=kind==='rotina'?'Conversar sobre o piloto':heading;
   current=kind;
   area.value=drafts.get(draftKey())??(interest?'INTERESSE · '+proj.name+' · Oi, Labs! A parte que eu usaria é ___. Hoje resolvo isso com ___. Podemos conversar sobre esse uso?':draft[kind]+(proj&&kind==='app'?' Vi o exemplo de '+proj.name+'.':''));
   status.textContent='';
 };
 if(!interest){$('#tipo').value=service;$('#tipo').onchange=e=>update(e.target.value)}
 update(service);
 area.addEventListener('input',()=>{drafts.set(draftKey(),area.value);status.textContent=''});
 const hasText=()=>{
  if(area.value.trim())return true;
  area.focus();status.textContent='Escreva uma mensagem primeiro.';return false;
 };
 const subject=()=>encodeURIComponent(interest?heading:current==='geral'?'Pedido de orçamento · IAscende Labs':'Pedido de orçamento · '+services[current]);
 const text=()=>encodeURIComponent(area.value);
 // Build a destination only after the visitor explicitly chooses a channel.
 $('#email').onclick=()=>{
  if(hasText())location.href='mailto:'+email+'?subject='+subject()+'&body='+text();
 };
 $('#gmail').onclick=()=>{
  if(hasText())window.open('https://mail.google.com/mail/?view=cm&fs=1&to='+email+'&su='+subject()+'&body='+text(),'_blank','noopener,noreferrer');
 };
 if(hasWhatsapp)$('#whatsapp').onclick=()=>{
  if(hasText())window.open('https://wa.me/'+whatsappNumber+'?text='+text(),'_blank','noopener,noreferrer');
 };
 $('#copiar').onclick=async()=>{
  if(!hasText())return;
  try{await navigator.clipboard.writeText(area.value);status.textContent='Texto copiado. Cole no canal de sua preferência e revise antes de enviar.'}
  catch{area.select();status.textContent='O navegador bloqueou a cópia. Copie o texto selecionado e cole no canal de sua preferência.'}
 };
}
function drawFilm(){
 modal.className='theater';
 content.innerHTML=`${movie('labs')}<div class="toolbar"><div><h2 id="titulo">Cinco projetos em 25 segundos</h2><p>Capturas dos aplicativos com dados fictícios. Vídeo sem som.</p></div><a href="#projetos">Experimentar os projetos ↓</a></div>`;
}
function dispose(retain=false){
 viewer.hidden=true;
 if(!retain){viewer.replaceChildren();delete viewer.dataset.demo;delete viewer.dataset.path}
 const old=content.querySelector('video');
 if(old)old.pause();
 content.replaceChildren();
}
let caller=null,rootHash='',backTo='',lastRoute='';
function closePanel(){
 const name=rootHash;history.replaceState(null,'',location.pathname+location.search+name);
 dispose();modal.close();lastRoute=name;
 if(caller?.isConnected)caller.focus({preventScroll:true});
}
function navigate(){
 const current=location.hash;const [name,id,from]=current.slice(1).split('/');
 const isProject=keys.includes(name)||name==='site';
 const trial=name==='testar'&&(keys.includes(id)||id==='atendimento');
 const want=name==='interesse'&&keys.includes(id)&&id!=='fila';
 if(!(isProject||trial||want||name==='orcamento'||name==='filme')){
  if(modal.open){dispose();modal.close()}
  lastRoute=current;
  const anchor=document.getElementById(name);
  if(anchor)anchor.scrollIntoView();
  return;
 }
 if(!modal.open){caller=document.activeElement;rootHash=lastRoute}
 const prev=lastRoute;lastRoute=current;
 const retain=viewer.dataset.demo&&((trial||want)&&id===viewer.dataset.demo||prev==='#testar/fila/site'&&current==='#orcamento/site');
 dispose(retain);modal.className='';backTo='';
 if(isProject)showProject(name);
 if(trial)backTo=showTrial(id,from);
 if(name==='filme')drawFilm();
 if(want||name==='orcamento'){
   if(want)backTo=prev==='#testar/'+id||prev==='#testar/'+id+'/historia'?prev:'#'+id;
   else if(prev==='#site'||prev==='#testar/fila/site'||keys.includes(from))backTo=prev;
   contact(want,id,keys.includes(from)?from:null);
 }
 $('#voltar').textContent=backTo?'← Voltar':'← Voltar ao Labs';
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
 $('#voltar').focus({preventScroll:true});
}
$('#fechar').onclick=closePanel;
$('#voltar').onclick=()=>{if(backTo)location.hash=backTo;else closePanel()};
modal.addEventListener('cancel',e=>{e.preventDefault();closePanel()});
modal.addEventListener('click',e=>{
 if(e.target!==modal)return;
 const b=modal.getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closePanel();
});
addEventListener('hashchange',navigate);
navigate();
