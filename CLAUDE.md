# simple-alarm-app

## プロジェクト概要
ビルド不要でブラウザだけで動くシンプルなアラームアプリ。

## 主要機能
- 現在時刻のリアルタイム表示（HH:MM:SS）
- アラーム時刻のセット／解除
- アラーム発火時に Web Audio API でビープ音 + 画面フラッシュ
- 「止める」ボタンまたは Enter キーで停止

## 技術スタック
- HTML5 / CSS3 / Vanilla JavaScript
- Web Audio API（サウンド）
- ビルドツール・フレームワーク不使用

## ディレクトリ構成
```
simple-alarm-app/
├── index.html
├── style.css
├── app.js
├── README.md
└── CLAUDE.md
```

## セットアップ
`index.html` をブラウザで直接開くだけで動作する。
ローカルサーバーを使う場合: `npx serve .`

## 開発上の注意
- Web Audio API はユーザー操作後でないと音が鳴らない（ブラウザ仕様）
- アラームチェックは毎秒 tick() で行い、秒が 0 のときのみ発火
