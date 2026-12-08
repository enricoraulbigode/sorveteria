/* Cardápio da Sorveteria da Jô — dados reais copiados do cardápio atual (pedir.delivery) */
(function(){
const ADD_COPO={name:'Adicionais (camadas embaixo, no meio e em cima)',min:0,max:5,opts:[
['Leite em pó',0],['Leite condensado',0],['Banana',0],['Morango',2.5],['Uva',0],['Granola',0],['Amendoim',0],['Paçoca',0],
['Pistache creme',6],['Creme de avelã',1],['Flocos de chocolate macio',0],['Chocoball',0],['Confete',0],['Ovomaltine extra crocante',2],
['Creme de leite Ninho',4.5],['Creme de Paçoquita',2.5],['Creme de Rafaello',5],['Nutella original',7],['Creme Bueno',4.5],
['Mumu doce de leite',0],['Calda de chocolate',0],['Calda de morango',0]]};
const EXTRA_BURGER={name:'Potencialize seu burger',min:0,max:7,opts:[
['Fatias extras de bacon',4],['Salada (alface, picles e tomate)',3],['Cheddar',3],['Catupiry original',4],['Ovo',2.5],['Queijo extra',2],
['Tomate',1],['Picles',1],['Alface',1],['Anéis de cebola com barbecue',4],['Frango empanado',5],['Cream cheese com limão e cebola crispy',5.5],
['Hambúrguer extra com queijo',10],['Cebola caramelizada',3.5]]};
const LATA=['Coca-Cola','Coca-Cola Zero','Guaraná Antarctica','Guaraná Zero','Sprite','Fanta Laranja','Fanta Uva','Schweppes'];
const MENU=[
{cat:'Açaí no copo',sub:'Copos térmicos com até 5 adicionais em camadas',items:[
 {id:'copo-p',name:'Copo térmico P',desc:'Monte com seus adicionais',price:17.9,img:'acai',groups:[ADD_COPO]},
 {id:'copo-m',name:'Copo térmico M',desc:'Monte com seus adicionais',price:24.5,img:'acai',groups:[ADD_COPO]},
 {id:'copo-g',name:'Copo térmico G',desc:'Monte com seus adicionais',price:25.5,img:'acai',groups:[ADD_COPO]},
 {id:'acai-promo-p',name:'Açaí promocional pequeno',desc:'Granola, leite em pó, leite condensado e banana. Sem trocas.',price:16,img:'banana'},
 {id:'acai-promo-g',name:'Açaí promocional grande',desc:'Granola, leite em pó, leite condensado e banana. Sem trocas.',price:23,img:'banana'}]},
{cat:'Pastéis',sub:'Fritos na hora, cerca de 18 cm',items:[
 {id:'pastel-salgado',name:'Pastel médio salgado',desc:'Escolha até 3 ingredientes no recheio',price:22,img:'pastel',groups:[{name:'Recheio (até 3)',min:1,max:3,opts:[
  ['Carne',0],['Frango',0],['Bacon',0],['Presunto',0],['Cheddar',0],['Cream cheese',0],['Catupiry',0],['Cebola',0],['Tomate',0],['Calabresa',0],
  ['Azeitona',0],['Palmito',0],['Milho',0],['Brócolis',0],['Mussarela',0],['Orégano',0],['Ervilha',0],['Ovo',0],['Batata palha',0],['Champignon',0]]}]},
 {id:'pastel-doce',name:'Pastel médio doce',desc:'Escolha o sabor',price:0,from:16,img:'pastel',groups:[{name:'Sabor',min:1,max:1,opts:[
  ['Chocolate preto',16],['Chocolate branco',16],['Dois amores',16],['Romeu e Julieta',16],['Sensação preto',16],['Sensação branco',16],
  ['Banana com canela',16],['Chocolate preto com queijo',16],['Chocolate branco com queijo',16],['Banoff (doce de leite, banana e canela)',16],
  ['Doce de leite',16],['Charge',16],['Leitinho com massa de cacau',21]]}]}]},
{cat:'Burgers',sub:'Pão selado na chapa, maionese verde da casa',items:[
 {id:'crispy-chipotle',name:'Crispy Chicken Chipotle',desc:'Sobrecoxa empanada, 2 fatias de queijo prato, alface, tomate, pepino agridoce e chipotle',price:28,img:'burger-chipotle',groups:[EXTRA_BURGER]},
 {id:'bacon-bbq',name:'Chicken Bacon Barbecue',desc:'Pão australiano, sobrecoxa empanada, queijo prato, bacon em tiras e barbecue',price:29,img:'burger-bacon',groups:[EXTRA_BURGER]}]},
{cat:'Combos',sub:'Burger + mini fritas + refri lata',items:[
 {id:'combo-chipotle',name:'Combo Crispy Chipotle',desc:'Crispy Chicken Chipotle + mini fritas + refri lata',price:42.5,img:'burger-chipotle',groups:[{name:'Refri lata',min:1,max:1,opts:LATA.map(n=>[n,0])}]},
 {id:'combo-bbq',name:'Combo Chicken Bacon BBQ',desc:'Chicken Bacon BBQ + mini fritas + refri lata',price:43.5,img:'burger-bacon',groups:[{name:'Refri lata',min:1,max:1,opts:LATA.map(n=>[n,0])}]}]},
{cat:'Porções',sub:'Batata McCain, pesos antes do preparo',items:[
 {id:'mini-fritas',name:'Mini fritas',desc:'Porção individual',price:9.9,img:'fritas'},
 {id:'mini-fritas-qb',name:'Mini fritas queijo e bacon',desc:'Porção individual',price:19.9,img:'fritas'},
 {id:'fritas',name:'Fritas padrão',desc:'Pra dividir',price:26,img:'fritas'}]},
{cat:'Molhos extras',sub:'',items:[
 {id:'maionese',name:'Maionese verde',desc:'Sachê de maionese caseira',price:.9,ico:'sache'},
 {id:'catchup',name:'Catchup',desc:'Sachê',price:.4,ico:'sache'}]},
{cat:'Bebidas',sub:'Geladas',items:[
 {id:'lata',name:'Refrigerante lata',desc:'350 ml',price:0,from:6,ico:'lata',groups:[{name:'Sabor',min:1,max:1,opts:[
  ['Coca-Cola',6.9],['Coca-Cola Zero',6.9],['Guaraná Zero',6.9],['Guaraná Antarctica',6.9],['Sprite',6.9],['Schweppes',6.9],['Fanta Laranja',6.9],['Fanta Uva',6.9],['Água tônica',6.9],['Del Valle uva',6]]}]},
 {id:'600',name:'Refrigerante 600 ml',desc:'Garrafa',price:0,from:9.5,ico:'garrafa',groups:[{name:'Sabor',min:1,max:1,opts:[['Coca-Cola',9.5],['Fanta',9.5],['Coca-Cola Zero',9.5],['Guaraná Antarctica',9.5],['Sprite',9.5]]}]},
 {id:'2l',name:'Refrigerante 2 L',desc:'Pra família',price:0,from:16,ico:'garrafa',groups:[{name:'Sabor',min:1,max:1,opts:[['Coca-Cola',16],['Guaraná Antarctica',16],['Coca-Cola Zero',16]]}]},
 {id:'suco',name:'Suco',desc:'Garrafa 500 ml',price:0,from:11,ico:'copo',groups:[{name:'Sabor',min:1,max:1,opts:[['Natural de laranja',13],['Polpa de abacaxi',11],['Polpa de abacaxi com hortelã',11],['Polpa de acerola',11],['Polpa de maracujá',11],['Polpa de morango',11]]}]},
 {id:'caldo',name:'Caldo de cana',desc:'Geladinho',price:11,ico:'copo'},
 {id:'agua',name:'Água',desc:'Com ou sem gás',price:0,from:4,ico:'garrafa',groups:[{name:'Tipo',min:1,max:1,opts:[['Sem gás',4],['Com gás',4.5]]}]},
 {id:'monster',name:'Energético Monster',desc:'Lata 473 ml',price:13,ico:'lata'}]},
{cat:'Chopp',sub:'Servido na casa',items:[
 {id:'chopp',name:'Chopp',desc:'Gelado, com colarinho caprichado. Peça no balcão.',price:null,img:'chopp',balcao:true}]}];
const ICO={
 lata:'<svg viewBox="0 0 64 64"><rect x="18" y="10" width="28" height="46" rx="6" fill="#e3121f"/><rect x="20" y="8" width="24" height="5" rx="2" fill="#bbb"/><rect x="18" y="24" width="28" height="12" fill="#fff" opacity=".85"/></svg>',
 garrafa:'<svg viewBox="0 0 64 64"><path d="M27 6h10v8c0 3 6 6 6 12v28a4 4 0 0 1-4 4H25a4 4 0 0 1-4-4V26c0-6 6-9 6-12z" fill="#4a0810"/><rect x="21" y="30" width="22" height="12" fill="#f5a3bb"/></svg>',
 copo:'<svg viewBox="0 0 64 64"><path d="M16 12h32l-4 44H20z" fill="#f5b820"/><path d="M16 12h32l-1 8H17z" fill="#fff" opacity=".6"/><rect x="36" y="4" width="3" height="16" rx="1.5" fill="#e3121f" transform="rotate(12 37 12)"/></svg>',
 sache:'<svg viewBox="0 0 64 64"><rect x="12" y="16" width="40" height="32" rx="6" fill="#7bd389"/><path d="M12 22h40M12 42h40" stroke="#fff" stroke-dasharray="3 3"/></svg>'};
const ALL={};MENU.forEach(c=>c.items.forEach(i=>{i.cat=c.cat;ALL[i.id]=i}));
const brl=v=>'R$ '+(Number(v)||0).toFixed(2).replace('.',',');
window.JO={MENU,ALL,ICO,brl};
})();
