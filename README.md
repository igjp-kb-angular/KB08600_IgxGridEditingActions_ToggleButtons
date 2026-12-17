# IgxGrid – IgxGridEditingActions による行編集機能の有効・無効切り替え

IgxGrid の行操作メニュー (IgxActionStrip) に、行編集ボタンと行削除ボタンを表示するかどうかを、チェックボックスで切り替えるサンプルです。
`igx-action-strip` の中に `igx-grid-editing-actions` を置き、`editRow` と `deleteRow` の入力プロパティに true または false を渡すと、ボタンの表示と非表示が切り替わります。
`addRow` を true にして、行追加ボタンも表示しています。

詳しい解説は、KB 記事「[IgxGrid – IgxGridEditingActions による行編集機能の有効・無効切り替え](https://kb.jp.infragistics.com/?p=8600)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `igx-grid-editing-actions` の `editRow`、`deleteRow`、`addRow` を指定しています。グリッドには `rowEditable` を指定しています。
- [src/app/home/home.ts](src/app/home/home.ts): チェックボックスの操作で切り替わる `isEditRowEnabled` と `isDeleteRowEnabled` を、`signal` で保持しています。
- [src/app/data/nwindData.ts](src/app/data/nwindData.ts): グリッドに表示するデータです。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
