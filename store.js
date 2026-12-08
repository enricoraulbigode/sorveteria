/* Camada de dados: pedidos e configuração da loja.
   - Publicado (window.JO_SB preenchido em config.js): Supabase.
   - Prévia no Claude: banco do artefato; sem ele, o navegador. */
(function(){
const DEF={aberta:true,taxa:5,tempo:'40 a 60 min',retirada:'35 min',pix:'',whats:'',pin:'123456',esgotados:[],precos:{},precosOp:{},cupons:[],minimo:0};
const subs={orders:new Set(),config:new Set(),one:new Map()};
let mode='local',cfg={...DEF},orders=[],db=null,sb=null;
const emitO=()=>{subs.orders.forEach(f=>f(orders.slice()));subs.one.forEach((set,id)=>{const o=orders.find(x=>x.id===id);if(o)set.forEach(f=>f(o))})};
const emitC=()=>subs.config.forEach(f=>f({...cfg}));
const LO='jo_pedidos_v1',LC='jo_config_v1';
const lsGet=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
function loadLocal(){orders=lsGet(LO,[]).sort((a,b)=>b.ts-a.ts);cfg={...DEF,...lsGet(LC,{})}}
addEventListener('storage',e=>{if(mode!=='local')return;if(e.key===LO){loadLocal();emitO()}if(e.key===LC){loadLocal();emitC()}});
const SB=window.JO_SB||{};
const EMAIL=SB.email||'painel@sorveteriadajo.com.br';
const row=r=>({...r.dados,id:r.id,num:String(r.num).padStart(4,'0'),status:r.status,ts:Number(r.ts)});
let pollers=new Map(),ordersOn=false;
async function fetchOrders(){const {data,error}=await sb.from('pedidos').select('*').order('ts',{ascending:false}).limit(300);if(!error){orders=data.map(row);emitO()}}
async function fetchCfg(){const {data}=await sb.from('loja_config').select('dados').eq('id',1).maybeSingle();if(data){cfg={...DEF,...data.dados};emitC()}}
const ready=(async()=>{
  if(SB.url&&SB.key&&window.supabase){
    mode='supabase';sb=window.supabase.createClient(SB.url,SB.key,{auth:{persistSession:true,storageKey:'jo-painel'}});
    await fetchCfg();
    sb.channel('cfg').on('postgres_changes',{event:'*',schema:'public',table:'loja_config'},p=>{if(p.new&&p.new.dados){cfg={...DEF,...p.new.dados};emitC()}}).subscribe();
    setInterval(fetchCfg,60000);
    return mode;
  }
  loadLocal();
  for(let i=0;i<30&&!(window.claude&&window.claude.use);i++)await new Promise(r=>setTimeout(r,100));
  try{if(window.claude&&claude.use)db=await Promise.race([claude.use('db'),new Promise(r=>setTimeout(()=>r(null),7000))])}catch(e){db=null}
  if(db){mode='db';try{
    db.collection('pedidos').orderBy('ts','desc').limit(300).onSnapshot(s=>{orders=s.docs.map(d=>({...d.data()}));emitO()},()=>{});
    db.doc('config/loja').onSnapshot(s=>{cfg={...DEF,...(s.exists?s.data():{})};emitC()},()=>{});
  }catch(e){mode='local';db=null;loadLocal()}}
  emitO();emitC();return mode;
})();
function startOrders(){ // só o painel (precisa estar logado)
  if(ordersOn||mode!=='supabase')return;ordersOn=true;fetchOrders();
  sb.channel('ped').on('postgres_changes',{event:'*',schema:'public',table:'pedidos'},()=>fetchOrders()).subscribe();
  setInterval(fetchOrders,20000);
}
const Store={
  ready,get mode(){return mode},
  config:()=>({...cfg}),
  onConfig(f){subs.config.add(f);f({...cfg});return()=>subs.config.delete(f)},
  onOrders(f){subs.orders.add(f);f(orders.slice());ready.then(startOrders);return()=>subs.orders.delete(f)},
  onOrder(id,f){
    if(!subs.one.has(id))subs.one.set(id,new Set());subs.one.get(id).add(f);
    ready.then(()=>{
      if(mode==='supabase'){const tick=async()=>{const {data}=await sb.rpc('ver_pedido',{p_id:id});if(data)f(data)};tick();if(!pollers.has(id))pollers.set(id,setInterval(tick,5000))}
      else{const o=orders.find(x=>x.id===id);f(o||null)}
    });
    return()=>{subs.one.get(id).delete(f);if(pollers.has(id)){clearInterval(pollers.get(id));pollers.delete(id)}}
  },
  async addOrder(o){
    await ready;
    if(mode==='supabase'){const {data,error}=await sb.rpc('criar_pedido',{p:o});if(error)throw error;return data}
    if(mode==='db'){await db.collection('pedidos').doc(o.id).set(o);return {id:o.id,num:o.num}}
    const l=lsGet(LO,[]);l.push(o);lsSet(LO,l);loadLocal();emitO();return {id:o.id,num:o.num};
  },
  async updateOrder(id,patch){
    if(mode==='supabase'){const {error}=await sb.rpc('atualizar_pedido',{p_id:id,p_patch:patch});if(error)throw error;await fetchOrders();return}
    if(mode==='db'){await db.doc('pedidos/'+id).update(patch);return}
    const l=lsGet(LO,[]).map(x=>x.id===id?{...x,...patch}:x);lsSet(LO,l);loadLocal();emitO();
  },
  async setConfig(patch){
    if(mode==='supabase'){
      if(patch.pin){const p=String(patch.pin);if(p!==String(cfg.pin||'')){const {error}=await sb.auth.updateUser({password:p});if(error)throw error}}
      const {pin,...rest}=patch;cfg={...cfg,...rest};
      const {error}=await sb.from('loja_config').update({dados:{...cfg,pin:undefined},updated_at:new Date().toISOString()}).eq('id',1);if(error)throw error;emitC();return}
    cfg={...cfg,...patch};
    if(mode==='db'){await db.doc('config/loja').set(cfg)}else lsSet(LC,cfg);
    emitC();
  },
  /* login do painel */
  async session(){await ready;if(mode!=='supabase')return null;const {data}=await sb.auth.getSession();return data.session},
  async login(pin){await ready;
    if(mode==='supabase'){const {error}=await sb.auth.signInWithPassword({email:EMAIL,password:String(pin)});return !error}
    return String(pin)===String(cfg.pin||'123456')},
  async logout(){if(mode==='supabase')await sb.auth.signOut()}
};
window.Store=Store;
})();
