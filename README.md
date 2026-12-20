# カラー選択と写真の切り替え

展開後 index.html を開き、最後の Savoye Pen Holder を選ぶと写真が2枚あります。
既存サイトを維持する場合は HTML と CSS を上書きせず、shop.js と必要な写真を同じ階層に置きます。ZIP版にはサンプル商品として7点目を追加しています。寸法・価格・納期・色は販売前に修正してください。

## shop.js 冒頭の設定
- filament は色名と色コードです。新しい色はここに追加し、commonColors または商品の colors にも同じ名前を記入します。
- options の各行は data 配列の同じ位置の商品です。images に写真のファイル名を表示順に並べます。先頭がサムネイルになります。
- 例として1商品目を以下のように設定できます。使う画像ファイルは別途配置してください。

```js
{
  images: ['0.webp', 'lamp-side.jpg'],
  colors: ['Ivory', 'Black'],
  byColor: { Black: ['black.webp','black-side.webp'] }
},
```

色ごとの写真がない場合は共通写真を表示します。色の自動合成はしません。
商品名はカートの識別に使うため重複させないでください。
Shopify を有効にするには shopDomain と、全商品の全色に対応した個別の variants を指定します。価格は各色同一です。設定例は shop.js 冒頭を参照してください。初期状態はデモ決済です。
