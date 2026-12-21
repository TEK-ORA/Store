// 1点のPLA使用量。スライサー値(g)が分かれば null を数値に変更。
const grams = {Light1:null, Light2:null, Light3:null,fps:null, savoye:null, chair:null, pot:null,
 Porous_Totem:null,Tensile_Vessel:null,Bloom_Funnels:null,Facet_Vault:null,
 Four_Feet:null,Inflated_Diamond:null,Tilted_Loop:null}
const density=1.329, spoolYen=2600, earthYen=10000
const lightYen=2000
const paintYen=3000, markup=1.5
// ヤマト運輸・関東から関西、現金税込。三辺上限cm、重量上限kg、運賃円
const rates=[[60,2,1060],[80,5,1350],[100,10,1650],[120,15,2170],
 [140,20,2780],[160,25,3160],[180,30,4480],[200,30,5410]]
const allowanceMM=30 // 片側の緩衝材25mm＋段ボール5mm
function quote(p){
 const weight=grams[p.key] ?? p.cm3*density
 if(!Number.isFinite(weight)||weight<=0) throw Error('重量を確認してください '+p.key)
 const spools=Math.ceil(weight/1000), paint=p.key==='chair'?paintYen:0
 const material=spools*spoolYen+paint
 const dims=p.size.match(/[0-9.]+/g).map(Number)
 if(dims.length!==3||!dims.every(d=>d>0)) throw Error('寸法を確認してください '+p.key)
 const box=dims.map(mm=>Math.ceil((mm+2*(p.padding??allowanceMM))/10))
 const total=box.reduce((a,b)=>a+b)
 const [w,d,h]=box
 // 段ボールと緩衝材の概算。箱表面積1m²あたり0.8kg＋緩衝材100g
 const packing=Math.ceil(2*(w*d+w*h+d*h)*0.08+100)
 const kg=(weight+packing)/1000
 const rate=rates.find(([limit,maxKg])=>total<=limit && kg<=maxKg)
 if(!rate)throw Error('宅急便の規格外 '+p.key)
 const [tier,,shipping]=rate
 return {weight,spools,paint,materialCost:material,box,total,packing,kg,tier,shipping,price:Math.round(material*markup)+shipping+(p.light?lightYen:0)}
}
// 商品設定。価格と発送目安は仮設定です。
const shopDomain = ''
const filament = {'ウォールナットブラウン × ブラック':'linear-gradient(135deg,#895938 50%,#141414 50%)'}
const data=[], options=[]
// Flower Pen Stand ── 価格・納期は仮設定。色見本は画面表示用の近似値。
// 左から色名、ファイル名の先頭、表示色、ShopifyバリエーションID。
const fpsColors = [
  ['Mint Green',   'mint',   '#b9d798', ''],
  ['Milky White',  'white',  '#eeeae0', ''],
  ['Deep Black',   'black',  '#2e2d2d', ''],
  ['Peach Pink',   'pink',   '#ebabaa', ''],
  ['Light Blue',   'blue',   '#9bc4d9', ''],
  ['Almond Yellow','yellow', '#f3d384', '']
]
const flowerIndex = data.length
data.push({
  i:flowerIndex, name:'Flower Pen Stand', cat:1,
  key:'fps',cm3:108.598, days:'5〜7', size:'約 W139 × D144 × H100',
  color:fpsColors[0][0], material:'eSUN マットPLA',
  desc:'中心の花形の筒にはペンを、高さの違う周囲のポケットにはクリップやケーブルを。花びらのように連なる曲面に、細かな縦の筋が陰影をつくります。筆記具やクリップは付属しません。',
  keywords:'花形 花型 ペン立て 文具 FPS ミント 白 黒 ピンク ブルー イエロー'
})
const fps = options[flowerIndex] = {colors:[],byColor:{},variants:{}}
for (const [color,file,hex,id] of fpsColors) {
  filament[color]=hex
  fps.colors.push(color)
  fps.byColor[color]=['fps/'+file+'-empty.webp','fps/'+file+'-pens.webp']
  fps.variants[color]=id
}
fps.images=fps.byColor[fps.colors[0]]


data.push({
  i:1, name:'Savoye Pen Holder', cat:1, key:'savoye',cm3:870.10, days:'5〜7',
  size:'W220 × D160 × H140', material:'PLA樹脂', color:'Milky White',
  desc:'サヴォア邸のピロティと水平に連なる窓を、机の上に。屋上の曲面にペンを立て、足元の空間には小さなメモをしまえます。文具は付属しません。',
  keywords:'サヴォア邸 サボア邸 ペン立て 文具 ミルキーホワイト 白'
})
options[1]={images:['Savoye-Pen-Holder.webp','Savoye-Pen-Holder-In-Use.webp'],variants:{'Milky White':''}}

data.push({
  i:2, name:'The Chair (1/5)', cat:2, key:'chair',cm3:125.24, days:'7〜10',
  size:'約 W131.2 × D107.8 × H154.1', material:'PLA樹脂＋水性アクリル塗装',
  color:'ウォールナットブラウン × ブラック',
  desc:'背から肘掛けへ、一本の線のようにつながる曲面。The Chair を1/5スケールで再現した観賞用ミニチュアです。フレームはウォールナットブラウンに、座面は黒に塗り分けています。',
  keywords:'椅子 チェア ザ・チェア ミニチュア 家具 模型 1/5'
})
options[2]={images:['The-Chair.webp'],variants:{'ウォールナットブラウン × ブラック':''}}


const earthColors=[
 ['赤茶色','rust','#b45c38'],['薄緑色','sage','#a4b590'],
 ['黄土色','ochre','#c48c3d'],['ベージュ','beige','#d5bfa0']
]
const pot={i:3,name:'Facet Planter',cat:3,key:'pot',cm3:2036.86,
 days:'10〜14',size:'約 W295 × D336 × H442',
 material:'マットPLA',color:'土左官塗り・ベージュ',
 desc:'上下のパーツがかみ合い、菱形の面がひとつにつながる鉢。稜線が際立つマットPLAと、土の粒が細かな陰影をつくる土左官塗りから選べます。サイズは塗り前の上下セットの外寸です。植物は付属しません。',
 keywords:'鉢植え 鉢 プランター 土左官塗り Vase21'}
data.push(pot)
const finishes=options[3]={colors:[],byColor:{},variants:{
 'Mint Green':'','Milky White':'','Deep Black':'','Peach Pink':'','Light Blue':'','Almond Yellow':'',
 '土左官塗り・赤茶色':'','土左官塗り・薄緑色':'','土左官塗り・黄土色':'','土左官塗り・ベージュ':''
}}
for(const [k,[label,file,hex]] of [...fpsColors,...earthColors].entries()){
 const color=k<fpsColors.length?label:'土左官塗り・'+label
 filament[color]=hex
 finishes.colors.push(color)
 finishes.byColor[color]=['pot/'+file+'-plant.webp?v=14','pot/'+file+'.webp?v=14','pot/'+file+'-split.webp?v=14']
}
finishes.images=finishes.byColor[pot.color]

// STL名、体積（cm³）、仕上げ前の外寸（mm）、説明、初期色
const models=[
 ['Porous_Totem',1016.755+722.618+717.826,'W388 × D396 × H900','くぼみが縦に連なる、彫刻のようなプランター。A・B・Cの3パーツを積み重ねた姿です。3点を1セットでお届けします。',9],
 ['Tensile_Vessel',511.64,'W231 × D270 × H318','膜を引き上げたような曲面から、高さの異なる4つの開口が立ち上がります。小さな植物を組み合わせて、立体的な植栽を楽しめます。',9],
 ['Bloom_Funnels',583.087,'W300 × D300 × H293','ひとつの台座から3つの漏斗が枝分かれ。広がりの違う葉を並べると、それぞれの輪郭が際立ちます。',1],
 ['Facet_Vault',784.3,'W304 × D304 × H160','連続するアーチの上に、形も大きさも異なる18の多角形の開口が広がります。正面からは脚の間を抜ける光も楽しめます。',8],
 ['Four_Feet',215.60,'W163 × D163 × H181','ふくらみのある器を4本の短い脚で支えます。丸みを帯びた脚の間から、台の上に小さな影がのぞきます。',3],
 ['Inflated_Diamond',1200.554,'W419 × D413 × H420','菱形の面がふくらみながら連なる大ぶりの鉢。光の向きに合わせて凹凸の陰影が変わります。',7],
 ['Tilted_Loop',112.355,'W172 × D231 × H87','斜めに立ち上がる縁が、低く広がる台座へなめらかにつながります。見る方向によって開口の形が変化します。',4],
]
// [製品名、PLA推定体積cm³、W/D/H、説明、初期色、写真番号]
models.push(
 ['Light1',3182.74+543.332+288.627,'W363 × D359 × H1103','床置きの照明付きプランター。細いくびれの上から葉を照らし、周囲の壁に小さな光の粒を映します。',6,1],
 ['Light2',735.71674+735.80120,'W509 × D168 × H420','壁掛けの照明付きプランター。左右のパーツがひとつのくぼみを形づくり、奥からの光が葉の輪郭を浮かび上がらせます。左右一組で1点です。',7,3],
 ['Light3',1665374*.5*3/1000,'W387 × D363 × H380','球形の照明付きプランター。大きな開口から植物を眺められ、夜は丸い孔を通った光がテーブルや壁に広がります。',9,2]
)
// 色ごとのShopify IDを登録。例 Light1:{'土左官塗り・赤茶色':'12345'}
const planterVariants={}
for(const [key,volume,size,description,initial,photo] of models){
 const i=data.length, light=Boolean(photo), earthOnly=light||key==='Porous_Totem'
 const colors=finishes.colors.slice(earthOnly?fpsColors.length:0),byColor={}
 const first=finishes.colors[initial]
 for(const [j,[label,file]] of (earthOnly?earthColors:[...fpsColors,...earthColors]).entries()){
   const path=light?'light/'+photo+'-'+file:'vessels/'+key+'-'+file
   const views=light?['-day','-night','-empty']:key==='Facet_Vault'?['-plant','','-top']:['-plant','']
   byColor[colors[j]]=views.map(v=>path+v+(light?'.webp?v=15':'.webp?v=14'))
 }
 data.push({i,name:light?'Light '+key.slice(-1):key.replaceAll('_',' '),cat:3,key,light,earthOnly,padding:key==='Light1'?25:30,cm3:volume,days:'10〜14',
   size:'約 '+size,material:'マットPLA',color:first,desc:description+' 植物は付属しません。',
   keywords:key+' 鉢植え 鉢 プランター 土左官塗り'+(light?' Lighting ランプ 照明付きプランター '+description:'')})
 options[i]={colors,byColor,images:byColor[first],variants:planterVariants[key]||{}}
}
const isEarth=c=>c.startsWith('土左官塗り・')
const priceFor=(p,c)=>p.price+(isEarth(c)?earthYen:0)
const materialFor=(p,c)=>isEarth(c)?'PLA樹脂＋土左官塗り':p.material
const choices=data.map(p=>Math.max(0,options[p.i].colors?.indexOf(p.color)??0))
const chosen=p=>p.colors[choices[p.i]]
const currentPrice=p=>priceFor(p,chosen(p))
for (const p of data) {
  Object.assign(p,quote(p))
  const o = options[p.i] || {}
  p.images = o.images
  p.colors = [...new Set(o.colors?.length ? o.colors : [p.color])]
  p.byColor = o.byColor || {}
  if(p.cat===3){
    const galleryImages=p.byColor[p.color]
    if(['Porous_Totem','Tensile_Vessel'].includes(p.key)) galleryImages.push('look/'+p.key+'-detail.webp')
  }
  p.variants = o.variants || {}
}
const cats=['All','Pen Holders','Miniatures','Planters','Lighting']
const yen=n=>'¥'+n.toLocaleString('ja-JP'), $=id=>document.getElementById(id), drawer=$('drawer')
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const photos=(p,c)=>p.byColor[c]?.length ? p.byColor[c] : p.images
const lines=data.flatMap(p=>p.colors.map((color,j)=>({
  p,color,j,key:JSON.stringify([p.name,color]),variant:p.variants[color]
})))
const live = !!shopDomain && /^[a-z0-9-]+\.myshopify\.com$/.test(shopDomain)
  && lines.every(l=>/^[1-9]\d*$/.test(l.variant))
  && new Set(lines.map(l=>String(l.variant))).size===lines.length
let cat=0,cart={},q=1
const storageKey='shopColorCart:'+location.pathname
try {
  const saved=JSON.parse(localStorage.getItem(storageKey)||'{}')
  for (const {key} of lines) {
    const n=saved[key]
    if(Number.isInteger(n)&&n>0&&n<=99) cart[key]=n
  }
} catch {}
const items=()=>lines.filter(l=>cart[l.key])
const sum=()=>items().reduce((s,l)=>s+priceFor(l.p,l.color)*cart[l.key],0)
function save(){
  try{localStorage.setItem(storageKey,JSON.stringify(cart))}catch{}
  $('count').textContent=Object.values(cart).reduce((s,n)=>s+n,0)
}
function layout(list){$('products').classList.toggle('list',list);for(let x of ['grid','list'])$(x).classList.toggle('active',x===(list?'list':'grid'))}
function homePage(){drawer.close();cat=0;$('sort').selectedIndex=0;render();scrollTo(0,0)}
function render(){
$('filters').innerHTML=cats.map((c,i)=>`<button aria-pressed="${i===cat}" class="${i===cat?'active':''}" onclick="cat=${i};render()">${c}</button>`).join('')
let n=$('sort').selectedIndex
$('sortname').textContent=n?$('sort').value:'Sort by'
let a=data.filter(p=>!cat||p.cat===cat||(cat===4&&p.light))
if(!n)a.sort((a,b)=>Number(b.i===flowerIndex)-Number(a.i===flowerIndex))
if(n)a.sort((a,b)=>(currentPrice(a)-currentPrice(b))*(n===1?1:-1))
$('products').innerHTML=a.map(p=>`<button class="card" onclick="detail(${p.i})"><span class="photo"><img loading="lazy" src="${esc(photos(p,chosen(p))[0])}" alt="${esc(p.name)} ${esc(chosen(p))}"></span><span class="desc"><span class="info"><span class="name">${esc(p.name)}</span><span class="price">${yen(currentPrice(p))}${isEarth(chosen(p))?" · 土左官":""}</span></span><span class="plus">+</span></span></button>`).join('')}
function show(t,h){$('title').textContent=t;$('panel').innerHTML=h;if(!drawer.open)drawer.showModal();drawer.scrollTop=0}
drawer.onclick=e=>{if(e.clientX<drawer.getBoundingClientRect().left&&e.target===drawer)drawer.close()}
const row=(a,b)=>`<div class="row spec"><span>${a}</span><span>${b}</span></div>`

// 追加スタイル。既存のHTMLとCSSはそのままで利用できます。
const sheet=document.createElement('style')
sheet.textContent=`
.gal{position:relative;width:min(100%,43vh);margin:auto}
.gal-track{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain;border-radius:3px}
.gal-track::-webkit-scrollbar{display:none}
.gal-track img{flex:0 0 100%;width:100%;min-width:0;aspect-ratio:1;object-fit:contain;scroll-snap-align:start;scroll-snap-stop:always;user-select:none;background:#eeeae5}
.gal-track.moving{scroll-snap-type:none;cursor:grabbing}
.gal.many .gal-track{cursor:grab}
.gal-arrow{position:absolute;top:50%;transform:translateY(-50%);background:#ffffffe6;width:38px;height:38px;border-radius:50%;font:24px/1 Arial;box-shadow:0 1px 8px #0001}
.gal-prev{left:9px}.gal-next{right:9px}
.gal-count{position:absolute;right:10px;bottom:10px;background:#25221dba;color:white;font:12px Arial;padding:5px 10px;border-radius:20px;pointer-events:none}
.gal-nav{display:flex;justify-content:center;flex-wrap:wrap;gap:6px;margin-top:10px}
.gal-nav button{width:46px;padding:2px;border:1px solid transparent;border-radius:4px}
.gal-nav button[aria-current=true]{border-color:#262523}
.gal-nav img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:2px}
.filament{margin:16px 0;border:0;padding:0;min-width:0}
.finish{font-size:13px;margin:10px 0 8px;font-weight:600}
.filament legend{font-size:14px;padding:0;margin-bottom:9px}
.filament label{display:inline-flex;position:relative;cursor:pointer;margin:0 6px 5px 0}
.filament input{position:absolute;opacity:0}
.filament label span{display:flex;align-items:center;gap:7px;border:1px solid #d3d2ce;border-radius:24px;font-size:13px;padding:9px 12px}
.filament input:checked+span{border-color:#222;box-shadow:inset 0 0 0 1px #222}
.filament input:focus-visible+span{outline:2px solid #2260ae;outline-offset:2px}
.fil-chip{display:inline-block;width:18px;height:18px;vertical-align:middle;border-radius:50%;box-shadow:inset 0 0 0 1px #0002}
.color-note{display:block;margin:2px 0 12px;font-size:12px}
`
document.head.append(sheet)

function gallery(p,c,position=0){
  const urls=photos(p,c), n=urls.length
  const caption=k=>p.light?['昼の姿','夜の点灯','植物なし・植え込み口'][k]:p.cat===3?['植物あり','植物なし',p.i===3?'上下を分けた状態・植物あり':p.key==='Facet_Vault'?'上から見た開口':'植栽の詳細'][k]:'写真 '+(k+1)
  $('gallery').innerHTML=`<div class="gal ${n>1?'many':''}">
    <div class="gal-track" tabindex="0" aria-label="商品写真">${urls.map((u,k)=>
      `<img draggable="false" src="${esc(u)}" alt="${esc(p.name)} ${esc(c)} ${caption(k)}">`).join('')}</div>
    ${n>1?`<button class="gal-arrow gal-prev" aria-label="前の写真">‹</button>
      <button class="gal-arrow gal-next" aria-label="次の写真">›</button>
      <span class="gal-count" aria-live="polite">${caption(0)}　1 / ${n}</span>`:''}</div>
    ${n>1?`<div class="gal-nav">${urls.map((u,k)=>
      `<button aria-current="${k===0}" aria-label="${caption(k)} を表示"><img src="${esc(u)}" alt=""></button>`).join('')}</div>`:''}`
  $('photoNote').textContent=p.cat===3?c+' ｜ 植物は付属しません。色や質感・形状はイメージです。':p.colors.length>1?c+' ｜ 色はシミュレーションです。実物とは異なる場合があります。':'画像はイメージです。実物とは色味や細部が異なる場合があります。'
  if(n===1)return
  const root=$('gallery'),track=root.querySelector('.gal-track')
  const thumbs=root.querySelectorAll('.gal-nav button'),count=root.querySelector('.gal-count')
  const index=()=>Math.max(0,Math.min(n-1,Math.round(track.scrollLeft/track.clientWidth)))
  function go(k){
    track.scrollTo({left:((k+n)%n)*track.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
  }
  track.onscroll=()=>{
    const k=index()
    count.textContent=caption(k)+'　'+(k+1)+' / '+n
    thumbs.forEach((t,i)=>t.setAttribute('aria-current',String(k===i)))
  }
  if(position>0&&position<n){track.scrollLeft=Math.min(n-1,position)*track.clientWidth;track.onscroll()}
  thumbs.forEach((t,k)=>t.onclick=()=>go(k))
  root.querySelector('.gal-prev').onclick=()=>go(index()-1)
  root.querySelector('.gal-next').onclick=()=>go(index()+1)
  root.onkeydown=e=>{
    if(['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();go(index()+(e.key==='ArrowLeft'?-1:1))
    }
  }
  // タッチ操作はブラウザの標準スクロール。マウスのみドラッグを補います。
  let drag=null
  track.onpointerdown=e=>{
    if(e.pointerType!=='mouse'||e.button!==0)return
    drag={x:e.clientX,k:index(),left:track.scrollLeft}
    track.setPointerCapture(e.pointerId);track.classList.add('moving')
  }
  track.onpointermove=e=>{if(drag)track.scrollLeft=drag.left+drag.x-e.clientX}
  track.onpointerup=track.onpointercancel=e=>{
    if(!drag)return
    const d=drag.x-e.clientX
    const k=Math.min(n-1,Math.max(0,drag.k+(Math.abs(d)>32?Math.sign(d):0)))
    drag=null;track.classList.remove('moving');go(k)
  }
}
const chip=c=>`<i class="fil-chip" style="background:${filament[c]||'#eee'}"></i>`
function qty(v,id){
  return `<div class="qty"><button aria-label="数量を減らす" onclick="change(${id},-1)">−</button><span>${v}</span><button aria-label="数量を増やす" onclick="change(${id},1)">＋</button></div>`
}
function change(id,d){
  if(id<0){q=Math.max(1,Math.min(99,q+d));$('pick').innerHTML=qty(q,-1);return}
  const key=lines[id].key
  cart[key]=Math.min(99,cart[key]+d)
  if(cart[key]<=0)delete cart[key]
  save();bag()
}
function detail(i,j=choices[i]){
  const p=data[i];q=1
  show((p.light?'Lighting':cats[p.cat])+' / '+String(i+1).padStart(2,'0'),`
    <div id="gallery"></div>
    <h1>${esc(p.name)}</h1><strong id="unitPrice" aria-live="polite">${yen(priceFor(p,p.colors[j]))}</strong> <small>（税込・国内送料込）</small>
    ${p.colors.length===1 ? row(p.cat===2?'仕上げ':'カラー',chip(p.color)+' '+(p.color==='Milky White'?'ミルキーホワイト':esc(p.color))) : `<fieldset class="filament"><legend>${p.cat===3?'仕上げとカラー':'フィラメントカラー'}</legend>
    ${p.earthOnly?'<div class="finish">土左官塗りのみ</div>':p.cat===3?'<div class="finish">マットPLA</div>':''}
    ${p.colors.map((c,k)=>`${p.cat===3&&!p.earthOnly&&k===fpsColors.length?'<div class="finish">土左官塗り　＋'+yen(earthYen)+'</div>':''}<label><input type="radio" name="filament" value="${k}" ${j===k?'checked':''}>
      <span>${chip(c)}${esc(c.replace("土左官塗り・",""))}</span></label>`).join('')}</fieldset>`}
    ${p.light?'<small style="display:block;margin:8px 0">土左官仕上げ・照明代（2,000円）込み</small>':''}
    <small class="color-note" id="photoNote"></small>
    ${live?"":"<small>デモストアです。発送目安は仮設定です。</small>"}<p>発送目安　ご注文から ${p.days} 営業日</p>
    <div class="row"><div id="pick">${qty(1,-1)}</div>
    <button class="black" id="addColor" style="margin:0 0 0 14px">カートに追加　＋</button></div>
    <small role="alert" id="limit"></small>
    <p>${esc(p.desc)}</p>${row('サイズ',esc(p.size)+' mm')+row('梱包外寸の目安',p.box.join(' × ')+' cm')+row('素材','<span id="material">'+esc(materialFor(p,p.colors[j]))+'</span>')}
    <small>3Dプリントによる積層跡や色味には個体差があります。</small>`)
  gallery(p,p.colors[j])
  if(p.colors.length>1) drawer.querySelector('.filament').onchange=e=>{
    const prev=p.colors[j];j=Number(e.target.value)
    if(photos(p,prev)!==photos(p,p.colors[j])){
      const track=$('gallery').querySelector('.gal-track')
      const position=track.clientWidth ? Math.round(track.scrollLeft/track.clientWidth) : 0
      gallery(p,p.colors[j],position)
      if(drawer.scrollTop>100) drawer.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
    }
    choices[i]=j
    $('unitPrice').textContent=yen(priceFor(p,p.colors[j]))
    $('material').textContent=materialFor(p,p.colors[j])
    render()
    $('limit').textContent=''
  }
  $('addColor').onclick=()=>{
    const {key}=lines.find(l=>l.p===p&&l.j===j)
    if((cart[key]||0)+q>99){$('limit').textContent='同じ商品・色は合計99点までです。';return}
    cart[key]=(cart[key]||0)+q;save();bag()
  }
}
const backButton='<button class="outline" onclick="drawer.close()">ショッピングを続ける</button>'
function summary(edit){
  return items().map(l=>{
    const {p,color,j,key}=l,id=lines.indexOf(l)
    return `<div class="line"><img src="${esc(photos(p,color)[0])}" alt=""><div>
      <div class="row"><button onclick="detail(${p.i},${j})">${esc(p.name)}</button>${yen(priceFor(p,color)*cart[key])}</div>
      <small>${chip(color)} ${esc(color)} / ${p.days} 営業日で発送</small>
      <div class="row">${edit?qty(cart[key],id)+`<button class="remove" onclick="change(${id},-99)">削除</button>`:'数量 '+cart[key]}</div>
      </div></div>`
  }).join('')+`<div class="row total">小計（税込・国内送料込）<span>${yen(sum())}</span></div>`
}
function bag(){show('Cart ('+$('count').textContent+')',items().length?summary(true)+'<small>国内送料は表示価格に含まれています。</small><button class="black" onclick="checkout()">購入手続きへ　→</button>'+backButton:'<p>カートは空です。</p>'+backButton)}
function checkout(){if(!items().length)return bag()
if(shopDomain&&!live){show("Checkout","<p>商品と色ごとの決済設定をご確認ください。現在注文を受け付けていません。</p>"+backButton);return}
if(live){location.assign('https://'+shopDomain+'/cart/'+items().map(p=>p.variant+':'+cart[p.key]).join(','));return}
show('Checkout / デモ',summary(false)+row('追加送料',yen(0))+row('合計（税込・国内送料込）',yen(sum()))+'<p>決済のプレビューです。Shopify未接続のため、注文・請求・発送は発生しません。</p><button class="black" onclick="finishDemo()">デモ決済を試す　→</button><button class="outline" onclick="bag()">カートに戻る</button>')}
function finishDemo(){show('Checkout / デモ','<h1>デモ決済完了</h1><p>'+yen(sum())+' の購入フローを確認しました。実際の注文・請求はありません。</p>'+backButton);cart={};save()}
function findItem(){show('Search','<input id="query" type="search" placeholder="商品名、色、カテゴリーで検索" oninput="results()"><div id="results"></div>');$('query').focus();results()}
function results(){$('results').innerHTML=data.filter(p=>[p.name,...p.colors,p.keywords,cats[p.cat]].join(' ').toLowerCase().includes($('query').value.toLowerCase().trim())).map(p=>`<button class="line" onclick="detail(${p.i})"><img src="${esc(photos(p,chosen(p))[0])}" alt="">${esc(p.name)}　${yen(currentPrice(p))}</button>`).join('')||'<p>該当する商品はありません。</p>'}
function menu(){show('Menu','<button class="outline" onclick="homePage()">Shop</button><button class="outline" onclick="about()">About</button><button class="outline" onclick="guide()">Shopping Guide</button>')}
function about(){
 show('About TEKORA',`
   <article class="story">
     <div class="story-art"><img src="look/Porous_Totem.webp" alt="土左官仕上げのPorous Totem"><img src="look/Tensile_Vessel.webp" alt="植物を入れたTensile Vessel"></div>
     <h1>TEKORA</h1>
     <h2>想像を、技術によって実体化する。</h2>
     <p>デジタル空間で構想された自由な幾何学を、デジタルファブリケーションによって現実のプロダクトへと変換する。</p>
     <div class="origin">TEKTON × ORAMA</div>
     <dl><dt><b>TEK</b> — Tekton</dt><dd>構築・製作</dd>
     <dt><b>ORA</b> — Orama</dt><dd>構想・想像・ビジョン</dd></dl>
     <p>ギリシャ語の<span lang="el"> όραμα </span>（órama）は、ビジョンや心に描く理想像を意味します。ものをつくる手と、まだ見ぬ形を思い描く力。TEKORAという名前に、この二つを重ねました。</p>
   </article>`+backButton)
}
function guide(){show('Shopping Guide','<h2>ご注文について</h2><p>'+(live?'カートからShopifyの購入画面で配送先とお支払い方法を指定してください。':'現在はサンプルストアです。掲載画像はイメージです。デモ決済では注文されません。')+'</p><h2>発送と送料</h2><p>受注後に製作します。Light 1〜3とPorous Totemは土左官塗りのみです。Light 1〜3は照明代を含みます。各商品ページの営業日数は発送までの目安です。表示価格には1点ごとに国内送料が含まれています。複数点の場合も商品ごとに梱包し、追加送料はかかりません。</p><h2>お手入れ</h2><p>乾いた柔らかい布で拭き、直射日光や高温になる場所を避けてください。ミニチュアは脚や肘掛けを引っ張らず、座面を支えてお持ちください。</p>'+backButton)}
save();layout(false);render()
