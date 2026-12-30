// Monta a tigela com fotos em camadas. Medidas num quadro de 1000 x 1000.
const Tigela=(()=>{
const LUG={0:{1:[[500,455,470]],2:[[330,462,450],[670,462,450]],3:[[255,465,400],[745,465,400],[500,480,430]]},
1:{1:[[292,600,410]],2:[[262,590,385],[738,594,385]]},
2:[[510,612,350],[738,560,340],[205,535,330],[385,520,320],[630,524,320]]};
const itens=GR.map(g=>new Map(g.c.flatMap(c=>c[1]).map(i=>[i[0],i])));
let vivos=new Map();
return(el,sel,esc=1)=>{const q=[];
 sel[0].forEach((n,i)=>q.push([0,n,...LUG[0][sel[0].length][i],0]));
 sel[1].forEach((n,i)=>q.push([1,n,...LUG[1][sel[1].length][i],3]));
 let s=sel[1].length?0:1;const vagas=sel[1].length===2?[0,3,4,1,2]:sel[1].length?[1,0,4,3,2]:[0,1,2,3,4];let v=0;
 sel[2].forEach(n=>{const c=itens[2].get(n);c?.[2]?q.push([2,n,500,655,924,2]):q.push([2,n,...LUG[2][vagas[v++]],1])});
 const usados=new Set();let bateu=0;
 q.forEach(([k,n,x,y,w,cam])=>{const it=itens[k].get(n);if(!it)return;const id=k+n;usados.add(id);let e=vivos.get(id);
  if(!e){e=new Image();e.alt='';e.src='i/'+it[1]+'.webp';e.className=it[2]?'calda':'novo';if(vivos.size)bateu=1;vivos.set(id,e);el.querySelector('.recheio').append(e)}
  e.style.cssText=`left:${(x-w/2)/10}%;bottom:${(1000-y)/10}%;width:${w/10}%;z-index:${cam*1000+y}`});
 vivos.forEach((e,id)=>{if(!usados.has(id)){e.remove();vivos.delete(id)}});
 el.style.setProperty('--e',esc);if(bateu){const p=el.querySelector('.pal');p.classList.remove('bate');void p.offsetWidth;p.classList.add('bate')}}})();
