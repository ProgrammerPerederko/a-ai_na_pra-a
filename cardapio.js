// CARDÁPIO: para trocar sabores e preços, edite só este arquivo. Preços em centavos.
const FONE='558894875614';
// O mapa é o iframe do Google no index.html. Só a prévia do Claude, que bloqueia o Google, usa a imagem.
const MAPA_GOOGLE=!window.claude&&!/claude/.test(location.hostname+[...(location.ancestorOrigins||[])].join());
// ENTREGA POR REGIÃO: nome e taxa em centavos. Use null quando o valor for combinado na hora.
const ENTREGA=[{n:'Centro (sede)',v:300},{n:'Serrota',v:800},{n:'Salão',v:800},{n:'Outra localidade',v:null}];
// Enquanto for true, o site avisa que as taxas são exemplo. Troque para false com os valores da loja.
const TAXA_EXEMPLO=true;
const TAM=[{n:'200g',v:1100,m:[1,1,3]},{n:'300g',v:1500,m:[2,2,4]},{n:'400g',v:1999,m:[2,2,5]},{n:'500g',v:2500,m:[3,2,5]}];
// Cada item: nome e foto (pasta i). O terceiro valor "calda" cobre a tigela inteira.
const GR=[
{n:'Cremes',u:['creme','cremes'],f:'cremes',c:[['',[['Tapioca','c-tapioca'],['Óreo','c-oreo'],['Cupuaçu','c-cupuacu'],['Abacaxi','c-abacaxi'],['Abacaxi ao Vinho','c-abacaxiaovinho'],['Ninho','c-ninho'],['Ninho com Nutella','c-ninhocomnutella'],['Creme da Dany','c-cremedadany'],['KitKat','c-kitkat'],['Morango','c-morango'],['Maracujá','c-maracuja'],['Ouro Branco','c-ourobranco']]]]},
{n:'Frutas',u:['fruta','frutas'],f:'frutas',c:[['',[['Banana','banana'],['Kiwi','kiwi'],['Morango','morango'],['Manga','manga'],['Uva','uva'],['Cereja','cereja'],['Pitaya','pitaya']]]]},
{n:'Adicionais',u:['adicional','adicionais'],f:'crocantes',c:[
['Crocantes e cereais',[['Paçoquita','pacoquita'],['Farinha Láctea','farinhalactea'],['Leite em Pó','leiteempo'],['Sucrilhos','sucrilhos'],['Amendoim','amendoim'],['Granola','granola'],['Chocoball','chocoball'],['Castanha Triturada','castanhatriturada'],['Flocos de Tapioca','flocostapioca'],['Amendoim Colorido','amendoimcolorido'],['Choco Power','chocopower'],["M&M's (pequeno)",'mm'],['Ovomaltine','ovomaltine'],['Castanha Caramelizada','castanhacaramelizada']]],
['Chocolates e doces',[['Chocolate em Gotas Branco','gotasbranco'],['Chocolate em Gotas Preto','gotaspreto'],['Nutella','nutella','calda'],['Calda de Morango','caldamorango','calda'],['Tubetes','tubetes'],['Brigadeiro de Colher (chocolate)','brigadeiro'],['Brigadeiro de Colher (ninho)','brigadeironinho'],['Doce de Leite','doceleite','calda'],['Cookies Branco','cookiesbranco'],['Cookies Preto','cookiespreto']]],
['Balas e doces',[['Fini','fini'],['Marshmallow','marshmallow'],['Jujuba','jujuba'],['Gelatines','gelatines']]]]}];
const FAV=[{n:'Tradicional',i:'tradicional',d:'Banana, granola e chocolate',s:[[],['Banana'],['Granola','Nutella']]},{n:'Fit',i:'fit',d:'Banana, kiwi e granola',s:[[],['Banana','Kiwi'],['Granola']]},{n:'Energy',i:'energy',d:'Banana, morango, granola e chocolate',s:[[],['Banana','Morango'],['Granola','Nutella']]}];
const COPO=[{n:'300ml',v:1500,i:'copo300'},{n:'400ml',v:2000,i:'copo400'},{n:'500ml',v:2500,i:'copo500'}];
const SAB=[['Ferrero Rocher','Açaí, creme de avelã, castanha triturada, creme de chocolate com brownie'],['Maranguinho','Açaí, creme de morango, morangos picadinhos, creme de avelã'],['Napolitano','Açaí, creme de morango, creme de chocolate, creme de ninho'],['Oreo','Açaí, creme de oreo, farofa de biscoito, creme de avelã, biscoito oreo'],['Maracujá','Açaí, creme de maracujá, creme de avelã e brownie'],['Kit Kat','Açaí, creme de kit kat, creme de avelã'],['Ouro Branco','Açaí, creme de ouro branco, creme de avelã e creme de ninho']];
