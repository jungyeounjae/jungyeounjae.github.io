# jungyeounjae — GitHub Pages Portfolio

[GSAP](https://github.com/greensock/gsap) + GitHub API で動く静的ポートフォリオです。

## ローカル確認

```bash
cd portfolio
python -m http.server 8080
```

ブラウザで http://localhost:8080 を開きます。

## GitHub Pages デプロイ

1. GitHub で **`jungyeounjae.github.io`** リポジトリを作成
2. この `portfolio/` フォルダの中身をリポジトリ root に push

```
jungyeounjae.github.io/
├── index.html
├── css/
├── js/
└── README.md
```

3. 数分後 https://jungyeounjae.github.io で公開

## プロフィール README にリンク

```markdown
🌐 Portfolio: https://jungyeounjae.github.io
```

## カスタマイズ

- GitHub ユーザー名: `js/main.js` の `GITHUB_USER`
- 色・フォント: `css/style.css` の `:root`
