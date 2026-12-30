// CONTA DO CLIENTE. Na amostra, tudo fica guardado só no aparelho de quem usa.
// Na versão final, troque o conteúdo de "Dados" por chamadas ao servidor, com código de confirmação no login.
const Dados=(()=>{let mem={};const le=k=>{try{return JSON.parse(localStorage.getItem(k))??mem[k]??null}catch{return mem[k]??null}},gr=(k,v)=>{mem[k]=v;try{v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch{}};
const tudo=()=>le('acai_contas')||{};
return{async sessao(){const f=le('acai_sessao');return f&&tudo()[f]||null},
async entrar(fone){const c=tudo()[fone]||null;if(c)gr('acai_sessao',fone);return c},
async salvar(perfil,antigo){const t=tudo(),c=t[antigo||perfil.fone]||{pedidos:[]};if(antigo&&antigo!==perfil.fone)delete t[antigo];t[perfil.fone]={...c,perfil};gr('acai_contas',t);gr('acai_sessao',perfil.fone);return t[perfil.fone]},
async pedido(fone,p){const t=tudo(),c=t[fone];if(!c)return null;const u=c.pedidos[0];if(u&&JSON.stringify(u.itens)===JSON.stringify(p.itens)&&p.quando-u.quando<6e5)u.quando=p.quando;else c.pedidos.unshift(p);c.pedidos=c.pedidos.slice(0,50);gr('acai_contas',t);return c},
async sair(){gr('acai_sessao',null)},
async apagar(fone){const t=tudo();delete t[fone];gr('acai_contas',t);gr('acai_sessao',null)}}})();
