{const $=i=>document.getElementById(i),R=c=>'R$ '+(c/100).toFixed(2).replace('.',','),E=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const CAMPOS=['ob','no','zo','ru','pr','tr'],RAD=['r1','r2','g1','g2','g3'],ESC=[.86,.91,.96,1];
let S={t:1,c:1,s:[['Ninho com Nutella'],['Morango','Kiwi'],['Granola']],p:[]},tm;
const itens=GR.map(g=>g.c.flatMap(c=>c[1].map(i=>i[0]))),qt=()=>S.p.reduce((a,i)=>a+i.q,0),soma=()=>S.p.reduce((a,i)=>a+i.v*i.q,0),ent=()=>$('r1').checked,plu=(k,m)=>GR[k].u[m>1?1:0];
const aviso=t=>{const a=$('av');($('dl').open?$('dl'):document.body).append(a);a.textContent=t;a.hidden=false;clearTimeout(tm);tm=setTimeout(()=>a.hidden=true,2600)};
const zona=()=>ent()?ENTREGA.find(z=>z.n===$('zo').value):null,taxa=()=>zona()?.v??0,comb=()=>!!zona()&&zona().v===null;
const texto=()=>{const l=['*PEDIDO DE TESTE*',''],v=i=>$(i).value.trim(),tr=v('tr'),g=RAD.slice(2).map($).find(e=>e.checked).value,z=zona();
 S.p.forEach(i=>{l.push(`*${i.q}x ${i.n.replace(' sabor','')}* - ${R(i.v*i.q)}`);i.l.forEach(([t,x])=>{const u=GR.find(y=>y.n===t)?.u[x.length>1?1:0]||t;l.push(u[0].toUpperCase()+u.slice(1)+': '+x.join(', '))});if(i.o)l.push('Obs.: '+i.o);l.push('')});
 if(z)l.push(`Itens: ${R(soma())}`,`Entrega (${z.n}): ${comb()?'a combinar':R(z.v)}`);
 l.push(`*Total: ${R(soma()+taxa())}*`+(comb()?' + entrega':''),g+(g==='Dinheiro'&&tr?`, troco para ${/^\d/.test(tr)?'R$ ':''}${tr}`:''),'');
 l.push(`*${ent()?'Entrega':'Retirada na loja'}:* ${v('no')}`);
 if(ent()){l.push(v('ru'),v('zo'));if(v('pr'))l.push('Ref.: '+v('pr'))}return l.join('\n')};
const falta=()=>!$('no').value.trim()?['no','Escreva seu nome para enviar.']:ent()&&!zona()?['zo','Escolha sua região para somar a entrega.']:ent()&&!$('ru').value.trim()?['ru','Escreva o endereço da entrega.']:null;
const foto={cremes:'Creme de ninho, biscoito e abacaxi',frutas:'Banana, kiwi, pitaya e calda de morango',crocantes:'Granola, confeitos coloridos e chocolate'};
const monta=()=>{const T=TAM[S.t];
 $('ts').innerHTML=TAM.map((t,i)=>`<button id="t${i}" data-t="${i}" aria-pressed="${i===S.t}"><b>${t.n}</b><i>${R(t.v)}</i>${t.m.map((m,k)=>`<small>${m} ${plu(k,m)}</small>`).join('')}</button>`).join('');
 GR.forEach((g,k)=>{const n=S.s[k].length,m=T.m[k],e=$('n'+k);e.textContent=`${n} de ${m}`;e.className=n===m?'ok':'';itens[k].forEach((o,j)=>{const b=$(`o${k}-${j}`),p=S.s[k].includes(o);b.setAttribute('aria-pressed',p);b.className=!p&&n>=m?'no':''})});
 Tigela($('sv'),S.s,ESC[S.t]);$('vp').textContent=`${T.n} por ${R(T.v)}`;$('vt').textContent=S.s.flat().join(', ')||'Escolha os sabores e veja sua tigela aqui.'};
const copos=()=>{$('cs').innerHTML=COPO.map((c,i)=>`<button id="c${i}" data-c="${i}" aria-pressed="${i===S.c}"><img src="${c.i}.webp" alt=""><span>${c.n}<em>${R(c.v)}</em></span></button>`).join('')};
const pedido=()=>{const n=qt();$('it').innerHTML=n?S.p.map((i,k)=>`<div class="i"><header><span>${E(i.n)}</span><span>${R(i.v*i.q)}</span></header>${i.l.map(([t,x])=>`<p>${E(t)}: ${E(x.join(', '))}</p>`).join('')}${i.o?`<p>Obs.: ${E(i.o)}</p>`:''}<div class="q"><button id="m${k}" data-q="${k}" data-d="-1" aria-label="Tirar um">−</button><b>${i.q}</b><button id="p${k}" data-q="${k}" data-d="1" aria-label="Mais um">+</button></div></div>`).join(''):'<p>Ainda está vazio. Monte uma tigela ou escolha um copo.</p>'+(lembrado()?.p.length?'<button class="cta" id="re">Repetir meu último pedido</button>':'');
 $('fo').hidden=!n;$('bar').hidden=!n;$('vb').textContent=`Ver pedido (${n}): ${R(soma())}`;$('abre').textContent=n?`Meu pedido (${n})`:'Meu pedido';resumo()};
const resumo=()=>{$('en').hidden=!ent();$('dd').hidden=curto;$('rs').hidden=!curto;$('rt').textContent=(ent()?'Entregar para ':'Retirada por ')+$('no').value.trim()+(ent()?', '+$('ru').value.trim()+', '+$('zo').value:'');$('tl').hidden=!$('g3').checked;$('tt').textContent=R(soma()+taxa());$('ti').textContent=R(soma());$('le').hidden=!ent();$('te').textContent=zona()?(comb()?'A combinar':R(taxa())):'Escolha a região';$('tx').textContent=!ent()?'Você retira na loja.':comb()?'A loja informa a taxa pelo WhatsApp.':TAXA_EXEMPLO?'Taxas de exemplo. A loja define os valores.':'';const m=texto();$('ms').innerHTML=E(m).replace(/\*(.+?)\*/g,'<b>$1</b>');$('za').href='https://wa.me/'+FONE+'?text='+encodeURIComponent(m);if(!falta())$('er').hidden=true};
const CH='acai_dados',NAO='acai_nao',GUARDA=['no','zo','ru','pr'];
const preco=n=>(TAM.find(t=>n==='Açaí '+t.n)||COPO.find(c=>n.startsWith('Copo '+c.n+' ')))?.v;
const lembrado=()=>{try{const d=JSON.parse(localStorage.getItem(CH));return d?.f&&Array.isArray(d.p)?d:null}catch{return null}};
let curto=false;const completo=()=>!!($('no').value.trim()&&$('ru').value.trim()&&$('zo').value);
const lembra=()=>{try{if($('lb').checked){localStorage.setItem(CH,JSON.stringify({f:GUARDA.map(i=>$(i).value.trim()),p:S.p}));localStorage.removeItem(NAO)}else{localStorage.removeItem(CH);localStorage.setItem(NAO,'1')}}catch{}};
$('lb').addEventListener('change',()=>{if(!$('lb').checked){lembra();aviso('Dados apagados deste aparelho')}});
const calmo=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const voa=de=>{const pra=$('abre'),b=pra.getBoundingClientRect(),a=de.getBoundingClientRect();if(calmo()||!a.width)return;const c=de.cloneNode(true);c.removeAttribute('id');c.classList.add('voa');c.querySelectorAll('*').forEach(e=>e.style.animation='none');c.style.cssText+=`;left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px;max-width:none`;document.body.append(c);
 const dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height/2-a.top-a.height/2;c.animate([{transform:'none'},{transform:`translate(${dx*.45}px,${dy*.5-70}px) scale(.6) rotate(-10deg)`,offset:.45},{transform:`translate(${dx}px,${dy}px) scale(.08)`,opacity:.7}],{duration:800,easing:'ease-in-out'}).finished.finally(()=>{c.remove();pra.classList.remove('pulsa');void pra.offsetWidth;pra.classList.add('pulsa')})};
const poe=(x,de)=>{voa(de);$('ok').hidden=true;const i=S.p.find(y=>y.n===x.n&&y.o===x.o&&JSON.stringify(y.l)===JSON.stringify(x.l));i?i.q++:S.p.push({...x,q:1});pedido();aviso('Adicionado ao pedido')};
$('zo').innerHTML='<option value="">Escolha sua região</option>'+ENTREGA.map(z=>`<option value="${E(z.n)}">${E(z.n)}: ${z.v===null?'a combinar':z.v?R(z.v):'grátis'}</option>`).join('');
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
 else if(b.id==='re'){const d=lembrado();if(d){S.p=d.p.map(x=>({...x,v:preco(x.n)??x.v}));pedido();aviso('Último pedido copiado. Confira e envie.')}}
 else if(b.id==='mu'){curto=false;resumo();$('no').focus()}
 else if(b.id==='li'){curto=$('lb').checked&&completo();S.p=[];$('ok').hidden=true;pedido();$('dl').close()}
 else if(b.id==='abre'||b.id==='vb')$('dl').showModal();
 else if(b.id==='fe')$('dl').close();
 else if(b.id==='za'){const f=falta();if(f){e.preventDefault();curto=false;resumo();$('er').textContent=f[1];$('er').hidden=false;$(f[0]).focus()}else{$('ok').hidden=false;lembra()}}
 else if(b.id==='ce')navigator.clipboard.writeText($('ende').innerText.replace('\n',', ')).then(()=>aviso('Endereço copiado'),()=>aviso('Não deu para copiar. Selecione o texto do endereço.'));
 else if(b.id==='cp')navigator.clipboard.writeText(texto()).then(()=>aviso('Mensagem copiada'),()=>aviso('Selecione o texto acima para copiar'))});
$('dl').addEventListener('click',e=>{if(e.target===$('dl'))$('dl').close()});document.addEventListener('input',resumo);
if(!MAPA_GOOGLE)$('mp').replaceChildren($('mi').content.cloneNode(true));
const ini=d=>{if(d?.S?.p?.every(i=>i.l.every(Array.isArray))){S=d.S;CAMPOS.forEach(i=>$(i).value=d.f[i]||'');RAD.forEach(i=>$(i).checked=!!d.r[i])}monta();copos();pedido();const m=lembrado();try{$('lb').checked=!localStorage.getItem(NAO)}catch{}if(m){if(!$('no').value)GUARDA.forEach((i,k)=>$(i).value=m.f[k]||'');curto=completo();resumo()}};
const h=window.claude?.hot;h?.snapshot?.(()=>({S,f:Object.fromEntries(CAMPOS.map(i=>[i,$(i).value])),r:Object.fromEntries(RAD.map(i=>[i,$(i).checked]))}));h?.ready?h.ready(ini):ini(h?.data);}
