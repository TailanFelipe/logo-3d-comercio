const N=v=>v.toFixed(2).replace('.',','),RH=v=>'<span class="rs">R$</span> '+N(v),
  $=i=>document.getElementById(i),Q=(s,f)=>{for(const e of document.querySelectorAll(s))f(e)},
  P=document.body.dataset.p,PR=D.produtos[P];
const VZ={tranquila:'Tranquila',alegre:'Alegre',jovem:'Jovem'};let VO=VZ[LER('voz')]?LER('voz'):'tranquila';

// com a logo as figurinhas ficam mais baratas; os três itens do combo juntos têm preço de combo
const K=Object.keys(D.produtos),cent=v=>Math.round(v*100)/100,cheio1=i=>D.produtos[i].avulso??D.produtos[i].preco,
  preco=(i,L)=>{const p=D.produtos[i],v=L.includes('logo')?p.preco:cheio1(i),c=D.combo;return c.itens.includes(i)&&c.itens.every(k=>L.includes(k))?Math.min(v,c.preco):v},
  soma=L=>cent(L.reduce((t,i)=>t+preco(i,L),0)),cheio=L=>cent(L.reduce((t,i)=>t+cheio1(i),0)),RT=v=>'R$ '+N(v);
Q('[data-preco]',e=>e.innerHTML=RH(cheio1(P)));
Q('a.zap,a.zap-bt',a=>{a.href='https://wa.me/'+D.zap+'?text='+encodeURIComponent('Oi! Vim pelo site e queria tirar uma dúvida.');a.target='_blank';a.rel='noopener';a.addEventListener('click',()=>{if(window.fbq)fbq('track','Contact')})});
const CTA=document.querySelector('header [data-pedir]').textContent;

document.body.insertAdjacentHTML('beforeend',`<div id="fx" hidden><button class="bt" id="vp"><span id="fq"></span><b id="ft"></b></button></div>
<dialog id="de" aria-labelledby="dx"><form class="fm" id="fm" novalidate><b id="dx">Oi! Como é o nome do seu comércio?</b><p>Preencha aqui e veja os exemplos.</p>
<label>Nome do comércio<input id="cm" autocomplete="organization" maxlength="100"><span class="ev"></span></label>
<label>Seu nome<input id="cn" autocomplete="given-name" maxlength="80"><span class="ev"></span></label>
<label>Seu WhatsApp com DDD<input id="cf" type="tel" inputmode="tel" autocomplete="tel" maxlength="22" placeholder="(87) 99999-9999"><span class="ev"></span></label>
<label class="mel" aria-hidden="true">Site<input id="ch" tabindex="-1" autocomplete="off"></label>
<button class="bt" id="ok">Ver os exemplos</button><small>Usamos seus dados só para atender você, e podemos chamar no seu WhatsApp.</small></form></dialog>
<dialog id="dl" aria-labelledby="dn"><div class="dt"><b id="dn">Monte o seu pedido</b><button id="fe" type="button">Fechar</button></div><div id="op"></div><button id="mo" type="button" aria-expanded="false" aria-controls="ot">Ver outras opções</button><div id="ot" hidden></div><div id="dc" hidden><p id="dm"></p><button id="db">Completar o combo</button></div><div class="pf"><div class="to"><div><span>Total</span><small id="ec" hidden></small></div><b id="tt" aria-live="polite"></b></div><button class="bt" id="en">Pedir no WhatsApp</button></div></dialog>`);

// entrada: a pessoa conta quem é antes de ver a página (só nome, comércio e número)
const CP={comercio:'cm',nome:'cn',fone:'cf'},val=k=>$(CP[k]).value.trim(),
  dig=v=>{let d=v.replace(/\D/g,'').replace(/^0+/,'');return d.length>11&&d.startsWith('55')?d.slice(2):d},
  ERR={nome:v=>v.length>1?'':'Escreva o seu nome.',fone:v=>/^[1-9]{2}(9\d{8}|[2-5]\d{7})$/.test(dig(v))?'':'Confira o número com DDD.',comercio:v=>v.length>1?'':'Escreva o nome do comércio.'},
  checa=k=>{const e=$(CP[k]),m=ERR[k](val(k));e.setAttribute('aria-invalid',!!m);e.nextElementSibling.textContent=m;return!m};
let EU=null;try{EU=JSON.parse(sessionStorage.entrou||'null')}catch{}
if(!D.coleta)console.warn('config.js sem "coleta": os dados não estão sendo guardados.');
const manda=()=>{if(D.coleta)fetch(D.coleta,{method:'POST',mode:'no-cors',keepalive:true,body:JSON.stringify({...EU,site:$('ch').value})}).catch(()=>{})};
try{const g=JSON.parse(LER('dados')||'{}');for(const k in CP)if(g[k])$(CP[k]).value=g[k]}catch{}
for(const k in CP){const e=$(CP[k]);e.onblur=()=>{if(e.value)checa(k)};e.oninput=()=>{if(e.getAttribute('aria-invalid')==='true')checa(k)}}
$('fm').onsubmit=e=>{e.preventDefault();const ruim=Object.keys(CP).filter(k=>!checa(k));if(ruim.length)return $(CP[ruim[0]]).focus();
  EU={nome:val('nome'),fone:'55'+dig(val('fone')),comercio:val('comercio')};manda();if(window.fbq)fbq('track','Lead');
  GRAVA('dados',JSON.stringify({...EU,fone:val('fone')}));try{sessionStorage.entrou=JSON.stringify(EU)}catch{}$('de').close()};
$('de').oncancel=e=>e.preventDefault();$('de').onclose=()=>{if(!EU)$('de').showModal()};if(!EU)$('de').showModal();

// pedido: começa com o produto da página e deixa somar os outros
let C=[P];const dl=$('dl');
// o produto da página aparece sozinho; os outros ficam em "outras opções", cada um com o vídeo que explica o que é
const fechaV=x=>Q('.vp',d=>{if(d!==x&&!d.hidden){d.hidden=true;d.previousElementSibling.setAttribute('aria-expanded','false');d.firstElementChild?.pause()}});
function linha(i,b){const l=document.createElement('div'),w=D.produtos[i].video;l.className='ln';l.append(b);
  if(i!==P&&w){const a=document.createElement('button'),d=document.createElement('div');a.type='button';a.className='oq';a.setAttribute('aria-expanded','false');a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l14 8-14 8z"/></svg><span></span>';a.lastChild.textContent=w.texto;d.className='vp';d.hidden=true;
    a.onclick=()=>{const abre=d.hidden;fechaV(d);d.hidden=!abre;a.setAttribute('aria-expanded',abre);let v=d.firstElementChild;if(!abre)return v&&v.pause();
      if(!v){v=document.createElement('video');v.src='img/'+w.arq+'.mp4';v.poster='img/'+w.arq+'.jpg';v.controls=true;v.playsInline=true;v.width=480;v.height=853;v.onplay=()=>so(v);SO.push(v);d.append(v)}
      v.play().catch(()=>{});d.scrollIntoView({block:'center'})};l.append(a,d)}
  $(i===P?'op':'ot').append(l)}
let mais=false;const mostra=x=>{mais=x;$('ot').hidden=!x;$('mo').hidden=x;$('mo').setAttribute('aria-expanded',x);pinta()};
const LI=K.map(i=>{const b=document.createElement('button'),p=D.produtos[i];b.className='it';b.innerHTML='<img alt="" width="64" height="64"><span><b></b><small></small></span><i></i><em aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 12.5l5.5 5.5L20 6.5"/></svg></em>';b.children[0].src='img/'+p.img+'.webp';b.querySelector('b').textContent=p.nome;b.querySelector('small').textContent=p.de;b.onclick=()=>muda(C.includes(i)?C.filter(k=>k!==i):[...C,i]);linha(i,b);return[i,b]});
function muda(L){C=K.filter(i=>L.includes(i));pinta()}
function pinta(){const t=soma(C),ch=cheio(C),c=D.combo.itens;for(const[i,b]of LI){const on=C.includes(i),v=preco(i,on?C:[...C,i]),f=cheio1(i);b.setAttribute('aria-pressed',on);b.children[2].innerHTML=(v<f?'<s>'+RT(f)+'</s>':'')+RT(v)}
  $('tt').innerHTML=RH(t);$('ec').hidden=!(ch>t);$('ec').textContent='Você economiza '+RT(cent(ch-t));$('dc').hidden=!mais||!c.some(i=>C.includes(i))||c.every(i=>C.includes(i));$('en').disabled=!C.length;
  $('fq').textContent=C.length===1&&C[0]===P?CTA:'Ver meu pedido';$('ft').innerHTML=C.length?RH(t):''}
$('dm').textContent='Leve logo, figurinhas e narração juntas e pague '+RT(D.combo.preco)+' em cada uma.';$('db').onclick=()=>muda([...C,...D.combo.itens]);
$('en').onclick=()=>{if(window.fbq)fbq('track','Contact');const total=RT(soma(C));
  const u='https://wa.me/'+D.zap+'?text='+encodeURIComponent('Quero fazer este pedido:\n'+C.map(i=>'- '+D.produtos[i].nome+': '+RT(preco(i,C))).join('\n')+(C.includes('narracao')?'\nVoz da narração: '+VZ[VO]:'')+'\nTotal: '+total+'\n\nMeu nome: '+EU.nome+'\nComércio: '+EU.comercio);
  if(!window.open(u,'_blank'))location.href=u};
const abrir=()=>{if(!C.length)muda([P]);if(!dl.open){mostra(C.some(i=>i!==P));dl.showModal()}};
$('mo').onclick=()=>{mostra(true);$('ot').querySelector('button').focus({preventScroll:true});};dl.onclose=()=>fechaV();$('vp').onclick=abrir;$('fe').onclick=()=>dl.close();dl.onclick=e=>{if(e.target===dl)dl.close()};Q('[data-pedir]',b=>b.onclick=abrir);pinta();
// barra fixa aparece quando o botão da hero sai da tela
new IntersectionObserver(e=>$('fx').hidden=e[0].isIntersecting).observe(document.querySelector('header [data-pedir]'));

const parado=matchMedia('(prefers-reduced-motion:reduce)').matches;
// logos trocando na hero
if($('tr')){const L=[...$('tr').children];let i=0;const pega=k=>{const e=L[k%L.length];if(e.dataset.src){e.src=e.dataset.src;delete e.dataset.src}};if(!parado){pega(1);setInterval(()=>{const n=(i+1)%L.length;if(document.hidden||!L[n].complete)return;L[i].className='';i=n;L[i].className='on';pega(i+1)},3000)}}
// carrossel de figurinhas: repete o conjunto até cobrir a tela duas vezes
if($('fr')&&!parado){const t=$('fr'),b=[...t.children],n=Math.max(1,Math.ceil(Math.max(screen.width,innerWidth)/(b.length*86)));for(let k=1;k<2*n;k++)for(const e of b){const c=e.cloneNode();c.alt='';c.setAttribute('aria-hidden','true');t.append(c)}t.style.animationDuration=n*b.length*3.4+'s'}
// conversa do WhatsApp toca sozinha quando aparece
if($('demo')){const v=$('demo');if(parado)v.controls=true;else new IntersectionObserver(e=>e[0].isIntersecting?v.play().catch(()=>{v.controls=true}):v.pause(),{threshold:.25}).observe(v)}
// um som de cada vez: vídeos e narração
const SO=[],so=x=>SO.forEach(o=>o!==x&&o.pause());
Q('.vv',d=>{const[v,b]=d.children;SO.push(v);b.onclick=()=>{v.controls=true;b.hidden=true;v.play()};v.onplay=()=>so(v);v.onended=()=>{v.controls=false;b.hidden=false;v.load()}});
if($('na')){const a=$('na'),mm=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');SO.push(a);
  const estado=()=>{if(!a.paused)so(a);$('ni').setAttribute('d',a.paused?'M7 4l14 8-14 8z':'M6 4h4v16H6zM14 4h4v16h-4z');$('np').setAttribute('aria-label',a.paused?'Ouvir o exemplo de narração':'Pausar')},
    troca=()=>{const toca=!a.paused,b=$('ab').querySelector('[aria-pressed=true]');a.src='img/voz_'+b.dataset.q+'_'+VO+'.mp3';$('nx').textContent='“'+b.dataset.t+'”';$('nb').style.width=0;$('nt').textContent='0:00';if(toca)a.play().catch(()=>{});else estado()},
    marca=(g,b)=>{for(const o of $(g).children)o.setAttribute('aria-pressed',o===b)};
  for(const b of $('ab').children)b.onclick=()=>{marca('ab',b);troca()};
  for(const b of $('av').children)b.onclick=()=>{VO=b.dataset.v;GRAVA('voz',VO);marca('av',b);troca()};
  $('np').onclick=()=>{if(a.paused)a.play().catch(()=>{});else a.pause()};a.onplay=a.onpause=estado;
  a.ontimeupdate=()=>{$('nb').style.width=100*a.currentTime/(a.duration||1)+'%';$('nt').textContent=mm(a.currentTime)};
  marca('av',$('av').querySelector('[data-v='+VO+']'));troca()}
