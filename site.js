{const $=i=>document.getElementById(i),R=c=>'R$ '+(c/100).toFixed(2).replace('.',','),E=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const CAMPOS=['ob','no','ce2','ru','pr','tr'],RAD=['r1','r2','g1','g2','g3'],ESC=[.86,.91,.96,1];
let S={t:1,c:1,s:[['Ninho com Nutella'],['Morango','Kiwi'],['Granola']],p:[]},tm;
const itens=GR.map(g=>g.c.flatMap(c=>c[1].map(i=>i[0]))),qt=()=>S.p.reduce((a,i)=>a+i.q,0),soma=()=>S.p.reduce((a,i)=>a+i.v*i.q,0),ent=()=>$('r1').checked,plu=(k,m)=>GR[k].u[m>1?1:0];
const aviso=t=>{const a=$('av');($('dc').open?$('dc'):$('dl').open?$('dl'):document.body).append(a);a.textContent=t;a.hidden=false;clearTimeout(tm);tm=setTimeout(()=>a.hidden=true,2600)};
const texto=()=>{const n=qt(),l=['*PEDIDO DE TESTE*','Açaí na Praça',''],tr=$('tr').value.trim(),g=RAD.slice(2).map($).find(e=>e.checked).value;
 S.p.forEach((i,k)=>{l.push(`*ITEM ${k+1}: ${i.n}*`,`Quantidade: ${i.q}`);i.l.forEach(([t,x])=>l.push('',`*${t}*`,...x.map(y=>'- '+y)));if(i.o)l.push('',`*Observação*`,i.o);l.push('',i.q>1?`Valor: ${i.q} x ${R(i.v)} = ${R(i.v*i.q)}`:`Valor: ${R(i.v)}`,'----------------------')});
 l.push(ent()?'*ENTREGA*':'*RETIRADA NA LOJA*','Nome: '+$('no').value.trim());
 if(ent()){l.push('Endereço: '+$('ru').value.trim());if($('ce2').value.trim())l.push('CEP: '+$('ce2').value.trim());if($('pr').value.trim())l.push('Referência: '+$('pr').value.trim())}
 l.push('','*PAGAMENTO*','Forma: '+g);if(g==='Dinheiro')l.push('Troco: '+(tr?'para '+(/^\d/.test(tr)?'R$ ':'')+tr:'não precisa'));
 l.push('----------------------',`*TOTAL: ${R(soma())}*`);if(ent())l.push('Falta somar a taxa de entrega.');return l.join('\n')};
const falta=()=>!$('no').value.trim()?['no','Escreva seu nome para enviar.']:ent()&&!$('ru').value.trim()?['ru','Escreva o endereço da entrega.']:null;
const foto={cremes:'Creme de ninho, biscoito e abacaxi',frutas:'Banana, kiwi, pitaya e calda de morango',crocantes:'Granola, confeitos coloridos e chocolate'};
const monta=()=>{const T=TAM[S.t];
 $('ts').innerHTML=TAM.map((t,i)=>`<button id="t${i}" data-t="${i}" aria-pressed="${i===S.t}"><b>${t.n}</b><i>${R(t.v)}</i>${t.m.map((m,k)=>`<small>${m} ${plu(k,m)}</small>`).join('')}</button>`).join('');
 GR.forEach((g,k)=>{const n=S.s[k].length,m=T.m[k],e=$('n'+k);e.textContent=`${n} de ${m}`;e.className=n===m?'ok':'';itens[k].forEach((o,j)=>{const b=$(`o${k}-${j}`),p=S.s[k].includes(o);b.setAttribute('aria-pressed',p);b.className=!p&&n>=m?'no':''})});
 Tigela($('sv'),S.s,ESC[S.t]);$('vp').textContent=`${T.n} por ${R(T.v)}`;$('vt').textContent=S.s.flat().join(', ')||'Escolha os sabores e veja sua tigela aqui.'};
const copos=()=>{$('cs').innerHTML=COPO.map((c,i)=>`<button id="c${i}" data-c="${i}" aria-pressed="${i===S.c}"><img src="${c.i}.webp" alt=""><span>${c.n}<em>${R(c.v)}</em></span></button>`).join('')};
const pedido=()=>{const n=qt();$('it').innerHTML=n?S.p.map((i,k)=>`<div class="i"><header><span>${E(i.n)}</span><span>${R(i.v*i.q)}</span></header>${i.l.map(([t,x])=>`<p>${E(t)}: ${E(x.join(', '))}</p>`).join('')}${i.o?`<p>Obs.: ${E(i.o)}</p>`:''}<div class="q"><button id="m${k}" data-q="${k}" data-d="-1" aria-label="Tirar um">−</button><b>${i.q}</b><button id="p${k}" data-q="${k}" data-d="1" aria-label="Mais um">+</button></div></div>`).join(''):'<p>Ainda está vazio. Monte uma tigela ou escolha um copo.</p>';
 $('fo').hidden=!n;$('bar').hidden=!n;$('vb').textContent=`Ver pedido (${n}): ${R(soma())}`;$('abre').textContent=n?`Meu pedido (${n})`:'Meu pedido';resumo()};
const resumo=()=>{$('en').hidden=!ent();$('tl').hidden=!$('g3').checked;$('tt').textContent=R(soma());$('tx').textContent=ent()?'Taxa de entrega não incluída. A loja confirma o valor.':'Você retira na loja.';const m=texto();$('ms').innerHTML=E(m).replace(/\*(.+?)\*/g,'<b>$1</b>');$('za').href='https://wa.me/'+FONE+'?text='+encodeURIComponent(m);if(!falta())$('er').hidden=true};
let C=null,modo='',tel='';
const nums=v=>v.replace(/\D/g,''),mF=v=>{const n=nums(v).slice(0,11);return n.length<3?n:n.length<7?`(${n.slice(0,2)}) ${n.slice(2)}`:`(${n.slice(0,2)}) ${n.slice(2,n.length-4)}-${n.slice(-4)}`},mC=v=>{const n=nums(v).slice(0,8);return n.length>5?n.slice(0,5)+'-'+n.slice(5):n};
const cab=()=>{$('eu').textContent=C?'Olá, '+C.perfil.nome.split(' ')[0]:'Entrar';$('cv').innerHTML=C?`<span>Pedindo como <b>${E(C.perfil.nome)}</b>. Seus dados já estão preenchidos.</span>`:'<span>Quer guardar seus dados e pedidos para a próxima vez?</span><button class="lk" id="ei">Entrar ou criar cadastro</button>'};
const enche=()=>{if(!C)return;const p=C.perfil;$('no').value=p.nome;$('ce2').value=p.cep;$('ru').value=[p.rua+', '+p.num,p.bairro].filter(Boolean).join(', ');$('pr').value=p.ref||'';resumo()};
const preco=n=>(TAM.find(t=>n==='Açaí '+t.n)||COPO.find(c=>n.startsWith('Copo '+c.n+' ')))?.v;
const nota='<p class="n">Nesta amostra, os dados ficam só neste aparelho.</p>';
const conta=()=>{const c=$('cc'),p=C?.perfil||{};
 if(C&&modo!=='dados'){const F=FIDELIDADE,n=C.pedidos.length,f=n%F.pedidos||(n?F.pedidos:0);$('ct').textContent='Olá, '+p.nome.split(' ')[0];
  c.innerHTML=`<div class="fi"><h3>Cartão fidelidade</h3><p>${f>=F.pedidos?`Você completou! Peça o seu prêmio: ${F.premio}.`:`${f} de ${F.pedidos} pedidos. Completou, ganha ${F.premio}.`}</p><div class="se" role="img" aria-label="${f} de ${F.pedidos} carimbos">${[...Array(F.pedidos)].map((_,i)=>`<i class="${i<f?'t':''}">${i<f?'<img src="selo.webp" alt="">':''}</i>`).join('')}</div>${F.exemplo?'<p>Regra de exemplo. A loja define a quantidade e o prêmio.</p>':''}</div>
  <h3>Meus pedidos</h3>${n?C.pedidos.map((o,i)=>`<div class="hp"><header><span>${new Date(o.quando).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})}</span><span>${R(o.itens.reduce((a,x)=>a+x.v*x.q,0))}</span></header>${o.itens.map(x=>`<p><b>${x.q}x ${E(x.n)}</b>${x.l.length?': '+E(x.l.flatMap(y=>y[1]).join(', ')):''}</p>`).join('')}<button class="cta" id="h${i}" data-h="${i}">Pedir de novo</button></div>`).join(''):'<p>Seu primeiro pedido vai aparecer aqui.</p>'}
  <div class="cv"><span><b>Entregar em:</b> ${E(p.rua)}, ${E(p.num)}${p.bairro?', '+E(p.bairro):''}. CEP ${E(p.cep)}</span><button class="lk" id="ed">Mudar meus dados</button></div><button class="fe" id="sa1">Sair da conta</button>${nota}`}
 else if(C||modo==='novo'){$('ct').textContent=C?'Meus dados':'Criar cadastro';const t=(i,r,v,x='')=>`<label for="${i}">${r}<input id="${i}" value="${E(v||'')}" ${x}></label>`;
  c.innerHTML=`<form class="f" id="fcad" novalidate>${t('cn','Seu nome',p.nome,'autocomplete="name" maxlength="60"')}${t('cf','WhatsApp com DDD',mF(p.fone||tel),'inputmode="tel" autocomplete="tel-national" placeholder="(88) 90000-0000"')}${t('cp1','CEP',p.cep||CEP_LOJA,'inputmode="numeric" autocomplete="postal-code" maxlength="9"')}${t('cr','Rua',p.rua,'autocomplete="address-line1" maxlength="90"')}<div class="du">${t('cu','Número',p.num,'maxlength="10"')}${t('cb','Bairro',p.bairro,'maxlength="50"')}</div>${t('cx','Ponto de referência',p.ref,'maxlength="100"')}${C?'':'<label class="ck" for="ca"><input type="checkbox" id="ca"><span>Aceito guardar meus dados para facilitar os próximos pedidos. Posso apagar quando quiser.</span></label>'}<p class="ex" id="ee" role="alert" hidden></p><button class="cta">${C?'Salvar':'Criar cadastro'}</button></form>${C?'<button class="lk" id="vo">Voltar</button><button class="lk" id="ap">Apagar minha conta e meus pedidos</button>':'<button class="lk" id="te">Já tenho cadastro</button>'}${nota}`}
 else{$('ct').textContent='Entrar';c.innerHTML=`<p>Entre para ver seus pedidos, repetir um favorito e juntar carimbos no cartão fidelidade.</p><form class="f" id="fent" novalidate><label for="cf">WhatsApp com DDD<input id="cf" inputmode="tel" autocomplete="tel-national" placeholder="(88) 90000-0000" value="${E(mF(tel))}"></label><p class="ex" id="ee" role="alert" hidden></p><button class="cta">Entrar</button></form><button class="lk" id="cn1">Primeira vez? Criar cadastro</button><p class="n">O cadastro é opcional. Dá para pedir sem ele.</p>${nota}`}};
const erro=(t,i)=>{$('ee').textContent=t;$('ee').hidden=false;$(i).focus()};
const abreConta=()=>{modo=C?'':'entrar';$('dl').close();conta();$('dc').showModal()};
$('dc').addEventListener('input',e=>{if(e.target.id==='cf')e.target.value=mF(e.target.value);if(e.target.id==='cp1')e.target.value=mC(e.target.value)});
$('ce2').addEventListener('input',e=>e.target.value=mC(e.target.value));
$('dc').addEventListener('submit',async e=>{e.preventDefault();const v=i=>$(i).value.trim();tel=nums(v('cf'));if(tel.length<10)return erro('Escreva o WhatsApp com DDD.','cf');
 if(e.target.id==='fent'){const c=await Dados.entrar(tel);if(!c){modo='novo';conta();$('cn').focus();return aviso('Ainda não tem cadastro. Vamos criar?')}C=c}
 else{const f=[['cn','Escreva seu nome.'],['cr','Escreva a rua.'],['cu','Escreva o número ou s/n.']].find(x=>!v(x[0]));if(f)return erro(f[1],f[0]);if(nums(v('cp1')).length!==8)return erro('O CEP tem 8 números.','cp1');if(!C&&!$('ca').checked)return erro('Marque a opção para guardar seus dados.','ca');
  if(!C&&await Dados.entrar(tel)){await Dados.sair();modo='entrar';conta();return aviso('Esse WhatsApp já tem cadastro. É só entrar.')}
  C=await Dados.salvar({nome:v('cn'),fone:tel,cep:v('cp1'),rua:v('cr'),num:v('cu'),bairro:v('cb'),ref:v('cx')},C?.perfil.fone)}
 modo='';cab();enche();if(qt()){$('dc').close();$('dl').showModal()}else conta();aviso('Tudo certo, '+C.perfil.nome.split(' ')[0]+'!')});
const calmo=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const voa=de=>{const pra=$('abre'),b=pra.getBoundingClientRect(),a=de.getBoundingClientRect();if(calmo()||!a.width)return;const c=de.cloneNode(true);c.removeAttribute('id');c.classList.add('voa');c.querySelectorAll('*').forEach(e=>e.style.animation='none');c.style.cssText+=`;left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px;max-width:none`;document.body.append(c);
 const dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height/2-a.top-a.height/2;c.animate([{transform:'none'},{transform:`translate(${dx*.45}px,${dy*.5-70}px) scale(.6) rotate(-10deg)`,offset:.45},{transform:`translate(${dx}px,${dy}px) scale(.08)`,opacity:.7}],{duration:800,easing:'ease-in-out'}).finished.finally(()=>{c.remove();pra.classList.remove('pulsa');void pra.offsetWidth;pra.classList.add('pulsa')})};
const poe=(x,de)=>{voa(de);$('ok').hidden=true;const i=S.p.find(y=>y.n===x.n&&y.o===x.o&&JSON.stringify(y.l)===JSON.stringify(x.l));i?i.q++:S.p.push({...x,q:1});pedido();aviso('Adicionado ao pedido')};
$('tri').innerHTML=FAV.map((f,i)=>`<article><img src="${f.i}.webp" alt="Tigela ${f.n}"><div><h3>Açaí ${f.n}</h3><p>${f.d}</p><button class="cta a" id="f${i}" data-f="${i}">Montar uma assim</button></div></article>`).join('');
$('gs').innerHTML=GR.map((g,k)=>{let j=0;return `<div><img class="fo" src="${g.f}.webp" alt="${foto[g.f]}"><div class="h"><h3>${g.n}</h3><span id="n${k}"></span></div>${g.c.map(c=>`${c[0]?`<h4>${c[0]}</h4>`:''}<div class="c">${c[1].map(o=>`<button id="o${k}-${j}" data-k="${k}" data-j="${j++}"><img src="i/${o[1]}.webp" alt="" loading="lazy">${E(o[0])}</button>`).join('')}</div>`).join('')}</div>`}).join('');
$('sa').innerHTML=SAB.map((s,i)=>`<div><h3>${s[0]}</h3><p>${s[1]}</p><button class="cta a" id="s${i}" data-s="${i}" aria-label="Adicionar copo ${s[0]}">Adicionar</button></div>`).join('');
$('ch').innerHTML=[['morango',30,0,190],['kiwi',58,.8,-160],['banana',16,1.6,220],['oreo',66,2.4,-200],['manga',40,3.2,170],['morango2',24,4,-210],['kitkat',52,4.8,150]].map(([n,l,d,g])=>`<img src="i/p-${n}.webp" alt="" style="left:${l}%;animation-delay:${d}s;--g:${g}deg;--q:260%">`).join('');
{const f=[['Ninho com Nutella','c-ninhocomnutella'],['Morango','morango'],['Granola','granola'],['Kiwi','kiwi'],['Maracujá','c-maracuja'],["M&M's",'mm'],['Banana','banana'],['Óreo','c-oreo'],['Pitaya','pitaya'],['Marshmallow','marshmallow'],['Manga','manga'],['Tubetes','tubetes']].map(([n,i])=>`<span><img src="i/${i}.webp" alt="">${E(n)}</span>`).join('');$('fx').innerHTML=f+f}
if(!calmo()){const o=new IntersectionObserver(l=>l.filter(x=>x.isIntersecting).forEach((x,i)=>{o.unobserve(x.target);x.target.animate([{opacity:0,transform:'translateY(44px) scale(.96)'},{opacity:1,transform:'none'}],{duration:650,delay:i*90,easing:'cubic-bezier(.2,.8,.3,1)',fill:'backwards'})}),{rootMargin:'0px 0px 30px 0px'});document.querySelectorAll('h2,.tri article,.h,.fo,.sa>div,#mp,dl,.bt,.cp').forEach(e=>e.closest('dialog')||o.observe(e))}
document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;const d=b.dataset;
 if(d.t){S.t=+d.t;const x=S.s.some((l,k)=>l.length>TAM[S.t].m[k]);S.s=S.s.map((l,k)=>l.slice(0,TAM[S.t].m[k]));monta();$(b.id).focus();if(x)aviso('Tamanho menor: confira suas escolhas')}
 else if(d.k){const k=+d.k,o=itens[k][d.j],x=S.s[k],m=TAM[S.t].m[k];if(x.includes(o))S.s[k]=x.filter(y=>y!==o);else if(x.length<m){x.push(o)}else return aviso(`O de ${TAM[S.t].n} leva ${m} ${plu(k,m)}. Toque em um marcado para trocar.`);monta()}
 else if(d.f){S.s=FAV[d.f].s.map(x=>[...x]);if(S.t<1)S.t=1;monta();$('tigela').scrollIntoView();aviso('Agora escolha o creme')}
 else if(d.c){S.c=+d.c;copos();$(b.id).focus()}
 else if(d.s){const c=COPO[S.c];poe({n:`Copo ${c.n} sabor ${SAB[d.s][0]}`,v:c.v,l:[],o:''},$('c'+S.c).querySelector('img'))}
 else if(b.id==='ad'){if(!S.s[0].length)return aviso('Escolha pelo menos 1 creme');const T=TAM[S.t];poe({n:'Açaí '+T.n,v:T.v,l:S.s.map((x,k)=>[GR[k].n,[...x]]).filter(x=>x[1].length),o:$('ob').value.trim()},$('sv'));S.s=[[],[],[]];$('ob').value='';monta()}
 else if(d.q){const i=S.p[d.q];i.q+=+d.d;if(i.q<1)S.p.splice(d.q,1);pedido();$(b.id)?.focus()}
 else if(b.id==='eu'||b.id==='ei')abreConta();
 else if(b.id==='fc')$('dc').close();
 else if(b.id==='cn1'){tel=nums($('cf').value);modo='novo';conta()}
 else if(b.id==='te'){modo='entrar';conta()}
 else if(b.id==='ed'){modo='dados';conta()}
 else if(b.id==='vo'){modo='';conta()}
 else if(b.id==='sa1')Dados.sair().then(()=>{C=null;tel='';['no','ce2','ru','pr'].forEach(i=>$(i).value='');modo='entrar';cab();conta();resumo();aviso('Você saiu da conta')});
 else if(b.id==='ap'){if(b.dataset.ok)Dados.apagar(C.perfil.fone).then(()=>{C=null;tel='';['no','ce2','ru','pr'].forEach(i=>$(i).value='');modo='entrar';cab();conta();resumo();aviso('Conta apagada')});else{b.dataset.ok=1;b.textContent='Toque de novo para apagar tudo'}}
 else if(d.h){S.p=C.pedidos[d.h].itens.map(x=>({...structuredClone(x),v:preco(x.n)??x.v}));pedido();$('dc').close();$('dl').showModal();aviso('Pedido copiado. Confira e envie.')}
 else if(b.id==='li'){S.p=[];$('ok').hidden=true;pedido();$('dl').close()}
 else if(b.id==='abre'||b.id==='vb')$('dl').showModal();
 else if(b.id==='fe')$('dl').close();
 else if(b.id==='za'){const f=falta();if(f){e.preventDefault();$('er').textContent=f[1];$('er').hidden=false;$(f[0]).focus()}else{$('ok').hidden=false;if(C)Dados.pedido(C.perfil.fone,{quando:Date.now(),itens:structuredClone(S.p)}).then(c=>{if(c)C=c})}}
 else if(b.id==='ce')navigator.clipboard.writeText($('ende').innerText.replace('\n',', ')).then(()=>aviso('Endereço copiado'),()=>aviso('Não deu para copiar. Selecione o texto do endereço.'));
 else if(b.id==='cp')navigator.clipboard.writeText(texto()).then(()=>aviso('Mensagem copiada'),()=>aviso('Selecione o texto acima para copiar'))});
['dl','dc'].forEach(i=>$(i).addEventListener('click',e=>{if(e.target===$(i))$(i).close()}));document.addEventListener('input',resumo);
if(!MAPA_GOOGLE)$('mp').replaceChildren($('mi').content.cloneNode(true));
const ini=d=>{if(d?.S?.p?.every(i=>i.l.every(Array.isArray))){S=d.S;CAMPOS.forEach(i=>$(i).value=d.f[i]||'');RAD.forEach(i=>$(i).checked=!!d.r[i])}monta();copos();pedido();cab();Dados.sessao().then(c=>{C=c;cab();if(!$('no').value)enche()})};
const h=window.claude?.hot;h?.snapshot?.(()=>({S,f:Object.fromEntries(CAMPOS.map(i=>[i,$(i).value])),r:Object.fromEntries(RAD.map(i=>[i,$(i).checked]))}));h?.ready?h.ready(ini):ini(h?.data);}
