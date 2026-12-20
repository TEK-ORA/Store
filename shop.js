// 商品設定 ── 色名、色見本、写真はこのブロックで変更できます。
// ファイルの場所は index.html からの相対パス。1枚目が一覧の画像です。
// 各商品の元の色と、下の共通色を選択できます（仮のラインナップ）。
const filament = {
  Ivory:'#f1e7d5', Vermilion:'#e64d22', Charcoal:'#393838',
  Olive:'#93965d', Chalk:'#f5f4ef', Cobalt:'#193795',
  White:'#ffffff', Black:'#191919', Sand:'#c9ad90', Sage:'#879987'
}
const commonColors = ['White','Black','Sand','Sage']
const options = [
  { images:['0.webp'] }, // Halo Lamp。例 ['0.webp','lamp-side.jpg','lamp-on.webp']
  { images:['1.webp'] },
  { images:['2.webp'] },
  { images:['3.webp'] },
  { images:['4.webp'] },
  { images:['5.webp'] }
]
// 商品ごとの色を指定する例（元の色を含めて指定）
// options[0].colors = ['Ivory','Black']
// 色ごとに写真を変える例。未設定の色では商品の共通写真を表示します。
// options[0].byColor = { Black:['lamp-black.webp','lamp-black-side.jpg'] }
// Shopify用。色ごとに個別のバリエーションIDを文字列で指定します。
// options[0].variants = { Ivory:'123456789', Black:'987654321' }
const shopDomain = ''
const data=[
['Halo Lamp',1,24800,'Ivory','Ø240 × H220','10〜14','細いひだを通った光が、乳白色のシェードの縁に集まります。ベッドサイドや低い棚に置けるテーブルランプです。','テーブルランプ 照明'],
['Twist Vase',2,13200,'Vermilion','Ø155 × H210','7〜10','らせんを描く稜線が、見る角度によって表情を変える花器。ドライフラワーを一輪挿しても、空のままでも楽しめます。','花瓶 花器 オレンジ'],
['Orbit Bowl',3,9800,'Charcoal','Ø230 × H135','5〜7','ふっくらとした縁と小さな高台のバランスを楽しむボウル。玄関で鍵をまとめたり、棚に飾ったり。食品には使用できません。','ボウル 小物入れ 黒'],
['Flute Planter',2,8800,'Olive','Ø150 × H155','5〜7','丸みを帯びた縦のひだが陰影をつくる鉢カバー。受け皿と一緒にお使いください。','鉢 プランター 緑'],
['Knot Object',3,11000,'Chalk','W180 × D155 × H160','7〜10','一本の線が途切れずに重なり合う彫刻。置く向きにより、隙間から見える景色が変わります。','彫刻 オブジェ 白'],
['Ripple Tray',3,6600,'Cobalt','W250 × D110 × H35','5〜7','深い青の輪郭が何層にも重なる細長いトレイ。眼鏡やアクセサリーの定位置に。','トレイ 小物入れ 青']
].map(([name,cat,price,color,size,days,desc,keywords],i)=>({name,cat,price,color,size,days,desc,keywords,i}))
// 7点目は画像切替の動作確認用。価格・寸法・納期は仮設定です。
data.push({i:6,name:'Savoye Pen Holder',cat:3,price:4800,color:'Ivory',size:'W150 × D130 × H100',days:'5〜7',desc:'サヴォア邸をモチーフにしたペン立て。価格・仕様はサンプルです。',keywords:'サヴォア邸 ペン立て 文具'})
options[6]={images:['Savoye-Pen-Holder.webp','Savoye-Pen-Holder-In-Use.webp']}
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
  i:flowerIndex, name:'Flower Pen Stand', cat:3,
  price:3800, days:'5〜7', size:'約 W139 × D144 × H100',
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
let flowerChoice=0

for (const p of data) {
  const o = options[p.i] || {}
  p.images = o.images?.length ? o.images : [p.i+'.webp']
  p.colors = [...new Set(o.colors?.length ? o.colors : [p.color,...commonColors])]
  p.byColor = o.byColor || {}
  p.variants = o.variants || {}
}
const cats=['All','Lighting','Vessels','Objects']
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
  const old=localStorage.getItem(storageKey)===null
  const saved=JSON.parse(localStorage.getItem(old?'strataCart':storageKey)||'{}')
  for (const {p,color,key} of lines) {
    const n=old ? (color===p.color ? saved[p.i] : 0) : saved[key]
    if(Number.isInteger(n)&&n>0&&n<=99) cart[key]=n
  }
} catch {}
const items=()=>lines.filter(l=>cart[l.key])
const sum=()=>items().reduce((s,l)=>s+l.p.price*cart[l.key],0)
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
let a=data.filter(p=>!cat||p.cat===cat)
if(!n)a.sort((a,b)=>Number(b.i===flowerIndex)-Number(a.i===flowerIndex))
if(n)a.sort((a,b)=>(a.price-b.price)*(n===1?1:-1))
$('products').innerHTML=a.map(p=>`<button class="card" onclick="detail(${p.i})"><span class="photo"><img src="${esc(photos(p,p.colors[p.i===flowerIndex?flowerChoice:0])[0])}" alt="${esc(p.colors[p.i===flowerIndex?flowerChoice:0])}"></span><span class="desc"><span class="info"><span class="name">${esc(p.name)}</span><span class="price">${yen(p.price)}</span></span><span class="plus">+</span></span></button>`).join('')}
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
  $('gallery').innerHTML=`<div class="gal ${n>1?'many':''}">
    <div class="gal-track" tabindex="0" aria-label="商品写真">${urls.map((u,k)=>
      `<img draggable="false" src="${esc(u)}" alt="${esc(p.name)} ${esc(c)} 写真 ${k+1}">`).join('')}</div>
    ${n>1?`<button class="gal-arrow gal-prev" aria-label="前の写真">‹</button>
      <button class="gal-arrow gal-next" aria-label="次の写真">›</button>
      <span class="gal-count" aria-live="polite">1 / ${n}</span>`:''}</div>
    ${n>1?`<div class="gal-nav">${urls.map((u,k)=>
      `<button aria-current="${k===0}" aria-label="写真 ${k+1} を表示"><img src="${esc(u)}" alt=""></button>`).join('')}</div>`:''}`
  $('photoNote').textContent=p.i===flowerIndex?c+' ｜ 色はシミュレーションです。実物とは異なる場合があります。':p.byColor[c]?.length?'選択色の写真です。':'写真は共通です。色見本は実物と異なる場合があります。'
  if(n===1)return
  const root=$('gallery'),track=root.querySelector('.gal-track')
  const thumbs=root.querySelectorAll('.gal-nav button'),count=root.querySelector('.gal-count')
  const index=()=>Math.max(0,Math.min(n-1,Math.round(track.scrollLeft/track.clientWidth)))
  function go(k){
    track.scrollTo({left:((k+n)%n)*track.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
  }
  track.onscroll=()=>{
    const k=index()
    count.textContent=(k+1)+' / '+n
    thumbs.forEach((t,i)=>t.setAttribute('aria-current',String(k===i)))
  }
  if(position>0){track.scrollLeft=Math.min(n-1,position)*track.clientWidth;track.onscroll()}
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
function detail(i,j=i===flowerIndex?flowerChoice:0){
  const p=data[i];q=1
  show(cats[p.cat]+' / '+String(i+1).padStart(2,'0'),`
    <div id="gallery"></div>
    <h1>${esc(p.name)}</h1>${yen(p.price)} <small>（税込）</small>
    <fieldset class="filament"><legend>フィラメントカラー</legend>
    ${p.colors.map((c,k)=>`<label><input type="radio" name="filament" value="${k}" ${j===k?'checked':''}>
      <span>${chip(c)}${esc(c)}</span></label>`).join('')}</fieldset>
    <small class="color-note" id="photoNote"></small>
    <p>発送目安　ご注文から ${p.days} 営業日</p>
    <div class="row"><div id="pick">${qty(1,-1)}</div>
    <button class="black" id="addColor" style="margin:0 0 0 14px">カートに追加　＋</button></div>
    <small role="alert" id="limit"></small>
    <p>${esc(p.desc)}</p>${row('サイズ',esc(p.size)+' mm')+row('素材',p.material||(i===0?'PLA樹脂・LED':'PLA樹脂'))}
    <small>3Dプリントによる積層跡や色味には個体差があります。</small>`)
  gallery(p,p.colors[j])
  drawer.querySelector('.filament').onchange=e=>{
    const prev=p.colors[j];j=Number(e.target.value)
    if(photos(p,prev)!==photos(p,p.colors[j])){
      const track=$('gallery').querySelector('.gal-track')
      const position=track.clientWidth ? Math.round(track.scrollLeft/track.clientWidth) : 0
      gallery(p,p.colors[j],position)
    }
    if(i===flowerIndex){flowerChoice=j;render()}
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
      <div class="row"><button onclick="detail(${p.i},${j})">${esc(p.name)}</button>${yen(p.price*cart[key])}</div>
      <small>${chip(color)} ${esc(color)} / ${p.days} 営業日で発送</small>
      <div class="row">${edit?qty(cart[key],id)+`<button class="remove" onclick="change(${id},-99)">削除</button>`:'数量 '+cart[key]}</div>
      </div></div>`
  }).join('')+`<div class="row total">小計（税込）<span>${yen(sum())}</span></div>`
}
function bag(){show('Cart ('+$('count').textContent+')',items().length?summary(true)+'<small>送料は購入手続きで確認できます。</small><button class="black" onclick="checkout()">購入手続きへ　→</button>'+backButton:'<p>カートは空です。</p>'+backButton)}
function checkout(){if(!items().length)return bag()
if(shopDomain&&!live){show("Checkout","<p>商品と色ごとの決済設定をご確認ください。現在注文を受け付けていません。</p>"+backButton);return}
if(live){location.assign('https://'+shopDomain+'/cart/'+items().map(p=>p.variant+':'+cart[p.key]).join(','));return}
show('Checkout / デモ',summary(false)+row('国内送料（仮）',yen(800))+row('合計（税込）',yen(sum()+800))+'<p>決済のプレビューです。Shopify未接続のため、注文・請求・発送は発生しません。</p><button class="black" onclick="finishDemo()">デモ決済を試す　→</button><button class="outline" onclick="bag()">カートに戻る</button>')}
function finishDemo(){show('Checkout / デモ','<h1>デモ決済完了</h1><p>'+yen(sum()+800)+' の購入フローを確認しました。実際の注文・請求はありません。</p>'+backButton);cart={};save()}
function findItem(){show('Search','<input id="query" type="search" placeholder="商品名、色、カテゴリーで検索" oninput="results()"><div id="results"></div>');$('query').focus();results()}
function results(){$('results').innerHTML=data.filter(p=>[p.name,...p.colors,p.keywords,cats[p.cat]].join(' ').toLowerCase().includes($('query').value.toLowerCase().trim())).map(p=>`<button class="line" onclick="detail(${p.i})"><img src="${esc(photos(p,p.colors[p.i===flowerIndex?flowerChoice:0])[0])}" alt="">${esc(p.name)}　${yen(p.price)}</button>`).join('')||'<p>該当する商品はありません。</p>'}
function menu(){show('Menu','<button class="outline" onclick="homePage()">Shop</button><button class="outline" onclick="about()">About</button><button class="outline" onclick="guide()">Shopping Guide</button>')}
function about(){show('About TEKORA','<img class="hero" src="4.webp" alt="Knot Object"><h1>TEKORA</h1><p>TEKORA は、3Dプリントで暮らしの道具をつくるデザインスタジオです。</p><p>光を通す薄いひだ。指に馴染む小さな段差。樹脂を一層ずつ重ねる工程から生まれる質感を、照明や器のかたちに生かしています。</p>'+backButton)}
function guide(){show('Shopping Guide','<h2>ご注文について</h2><p>'+(live?'カートからShopifyの購入画面で配送先とお支払い方法を指定してください。':'現在はサンプルストアです。掲載画像・価格・仕様・納期は仮のものです。デモ決済では注文されません。')+'</p><h2>発送と送料</h2><p>受注後に製作します。各商品ページの営業日数は発送までの目安です。複数商品はすべて揃い次第発送します。送料は購入画面でご確認ください。</p><h2>お手入れ</h2><p>乾いた柔らかい布で拭き、直射日光や高温になる場所を避けてください。花器や鉢カバーには直接水を入れず、別容器をお使いください。</p>'+backButton)}
save();layout(false);render()
