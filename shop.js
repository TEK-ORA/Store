// Configure the myshopify.com domain and variant IDs in catalog order before launch.
const shopDomain='',variants=[]
const data=[
['Halo Lamp',1,24800,'Ivory','Ø240 × H220','10〜14','細いひだを通った光が、乳白色のシェードの縁に集まります。ベッドサイドや低い棚に置けるテーブルランプです。','テーブルランプ 照明'],
['Twist Vase',2,13200,'Vermilion','Ø155 × H210','7〜10','らせんを描く稜線が、見る角度によって表情を変える花器。ドライフラワーを一輪挿しても、空のままでも楽しめます。','花瓶 花器 オレンジ'],
['Orbit Bowl',3,9800,'Charcoal','Ø230 × H135','5〜7','ふっくらとした縁と小さな高台のバランスを楽しむボウル。玄関で鍵をまとめたり、棚に飾ったり。食品には使用できません。','ボウル 小物入れ 黒'],
['Flute Planter',2,8800,'Olive','Ø150 × H155','5〜7','丸みを帯びた縦のひだが陰影をつくる鉢カバー。受け皿と一緒にお使いください。','鉢 プランター 緑'],
['Knot Object',3,11000,'Chalk','W180 × D155 × H160','7〜10','一本の線が途切れずに重なり合う彫刻。置く向きにより、隙間から見える景色が変わります。','彫刻 オブジェ 白'],
['Ripple Tray',3,6600,'Cobalt','W250 × D110 × H35','5〜7','深い青の輪郭が何層にも重なる細長いトレイ。眼鏡やアクセサリーの定位置に。','トレイ 小物入れ 青']
].map(([name,cat,price,color,size,days,desc,keywords],i)=>({name,cat,price,color,size,days,desc,keywords,i}))
const live=/^[a-z0-9-]+\.myshopify\.com$/.test(shopDomain)&&variants.length===data.length&&data.every(p=>/^[1-9]\d*$/.test(variants[p.i]))
const cats=['All','Lighting','Vessels','Objects'],yen=n=>'¥'+n.toLocaleString('ja-JP'),$=id=>document.getElementById(id),drawer=$('drawer')
let cat=0,cart={},q=1
try{let saved=JSON.parse(localStorage.strataCart);for(let {i} of data)if(Number.isInteger(saved[i])&&saved[i]>0&&saved[i]<=99)cart[i]=saved[i]}catch{}
const items=()=>data.filter(p=>cart[p.i]),sum=()=>items().reduce((s,p)=>s+p.price*cart[p.i],0)
function save(){try{localStorage.strataCart=JSON.stringify(cart)}catch{}$('count').textContent=Object.values(cart).reduce((s,v)=>s+v,0)}
function layout(list){$('products').classList.toggle('list',list);for(let x of ['grid','list'])$(x).classList.toggle('active',x===(list?'list':'grid'))}
function homePage(){drawer.close();cat=0;$('sort').selectedIndex=0;render();scrollTo(0,0)}
function render(){
$('filters').innerHTML=cats.map((c,i)=>`<button aria-pressed="${i===cat}" class="${i===cat?'active':''}" onclick="cat=${i};render()">${c}</button>`).join('')
let n=$('sort').selectedIndex
$('sortname').textContent=n?$('sort').value:'Sort by'
let a=data.filter(p=>!cat||p.cat===cat)
if(n)a.sort((a,b)=>(a.price-b.price)*(n===1?1:-1))
$('products').innerHTML=a.map(p=>`<button class="card" onclick="detail(${p.i})"><span class="photo"><img src="${p.i}.webp" alt="${p.color}"></span><span class="desc"><span class="info"><span class="name">${p.name}</span><span class="price">${yen(p.price)}</span></span><span class="plus">+</span></span></button>`).join('')}
function show(t,h){$('title').textContent=t;$('panel').innerHTML=h;if(!drawer.open)drawer.showModal();drawer.scrollTop=0}
drawer.onclick=e=>{if(e.clientX<drawer.getBoundingClientRect().left&&e.target===drawer)drawer.close()}
const row=(a,b)=>`<div class="row spec"><span>${a}</span><span>${b}</span></div>`
function qty(v,id){return `<div class="qty"><button aria-label="数量を減らす" onclick="change(${id},-1)">−</button><span>${v}</span><button aria-label="数量を増やす" onclick="change(${id},1)">＋</button></div>`}
function change(i,d){if(i<0){q=Math.max(1,Math.min(99,q+d));$('pick').innerHTML=qty(q,-1);return}cart[i]=Math.min(99,cart[i]+d);if(cart[i]<=0)delete cart[i];save();bag()}
function detail(i){let p=data[i];q=1;show(cats[p.cat]+' / 0'+(i+1),`<img src="${i}.webp" class="hero" alt="${p.name}"><h1>${p.name}</h1>${yen(p.price)} <small>（税込）</small><p>発送目安　ご注文から ${p.days} 営業日</p><div class="row"><div id="pick">${qty(1,-1)}</div><button class="black" style="margin:0 0 0 14px" onclick="add(${i})">カートに追加　＋</button></div><p id="note">${p.desc}</p>${row('カラー',p.color)+row('サイズ',p.size+' mm')+row('素材',i===0?'PLA樹脂・LED':'PLA樹脂')}<small>3Dプリントによる積層跡や色味には個体差があります。</small>`)}
function add(i){if((cart[i]||0)+q>99){$('note').textContent='同じ商品はカート内の分を含め99点までです。';return}cart[i]=(cart[i]||0)+q;save();bag()}
const backButton='<button class="outline" onclick="drawer.close()">ショッピングを続ける</button>'
function summary(edit){return items().map(p=>`<div class="line"><img src="${p.i}.webp" alt=""><div><div class="row"><button onclick="detail(${p.i})">${p.name}</button>${yen(p.price*cart[p.i])}</div><small>${p.color} / ${p.days} 営業日で発送</small><div class="row">${edit?qty(cart[p.i],p.i)+`<button class="remove" onclick="change(${p.i},-99)">削除</button>`:'数量 '+cart[p.i]}</div></div></div>`).join('')+`<div class="row total">小計（税込）<span>${yen(sum())}</span></div>`}
function bag(){show('Cart ('+$('count').textContent+')',items().length?summary(true)+'<small>送料は購入手続きで確認できます。</small><button class="black" onclick="checkout()">購入手続きへ　→</button>'+backButton:'<p>カートは空です。</p>'+backButton)}
function checkout(){if(!items().length)return bag()
if(live){location.assign('https://'+shopDomain+'/cart/'+items().map(p=>variants[p.i]+':'+cart[p.i]).join(','));return}
show('Checkout / デモ',summary(false)+row('国内送料（仮）',yen(800))+row('合計（税込）',yen(sum()+800))+'<p>決済のプレビューです。Shopify未接続のため、注文・請求・発送は発生しません。</p><button class="black" onclick="finishDemo()">デモ決済を試す　→</button><button class="outline" onclick="bag()">カートに戻る</button>')}
function finishDemo(){show('Checkout / デモ','<h1>デモ決済完了</h1><p>'+yen(sum()+800)+' の購入フローを確認しました。実際の注文・請求はありません。</p>'+backButton);cart={};save()}
function findItem(){show('Search','<input id="query" type="search" placeholder="商品名、色、カテゴリーで検索" oninput="results()"><div id="results"></div>');$('query').focus();results()}
function results(){$('results').innerHTML=data.filter(p=>[p.name,p.color,p.keywords,cats[p.cat]].join(' ').toLowerCase().includes($('query').value.toLowerCase().trim())).map(p=>`<button class="line" onclick="detail(${p.i})"><img src="${p.i}.webp" alt="">${p.name}　${yen(p.price)}</button>`).join('')||'<p>該当する商品はありません。</p>'}
function menu(){show('Menu','<button class="outline" onclick="homePage()">Shop</button><button class="outline" onclick="about()">About</button><button class="outline" onclick="guide()">Shopping Guide</button>')}
function about(){show('About Strata','<img class="hero" src="4.webp" alt="Knot Object"><h1>Strata</h1><p>Strata は、3Dプリントで暮らしの道具をつくるデザインスタジオです。</p><p>光を通す薄いひだ。指に馴染む小さな段差。樹脂を一層ずつ重ねる工程から生まれる質感を、照明や器のかたちに生かしています。</p>'+backButton)}
function guide(){show('Shopping Guide','<h2>ご注文について</h2><p>'+(live?'カートからShopifyの購入画面で配送先とお支払い方法を指定してください。':'現在はサンプルストアです。掲載画像・価格・仕様・納期は仮のものです。デモ決済では注文されません。')+'</p><h2>発送と送料</h2><p>受注後に製作します。各商品ページの営業日数は発送までの目安です。複数商品はすべて揃い次第発送します。送料は購入画面でご確認ください。</p><h2>お手入れ</h2><p>乾いた柔らかい布で拭き、直射日光や高温になる場所を避けてください。花器や鉢カバーには直接水を入れず、別容器をお使いください。</p>'+backButton)}
save();layout(false);render()
