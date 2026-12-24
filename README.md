# podour2cents.com

支无不言 PodOur2Cents 的网站。纯静态页面，没有数据库，也不需要构建。

- `site/data.js`：节目、嘉宾、活动、合作伙伴。发新一期时在 `EPISODES` 最上面加一行，首屏的「最新一期」会自动换。
- `site/index.html`：其余文字，中英文写在一起。
- `site/style.css`、`site/app.js`：样式和交互。

本地预览：`python3 -m http.server -d site 8000`，然后打开 http://localhost:8000 。

## 部署

网站放在 netcup 服务器的 `/opt/sites/podour2cents`，由 [speaking-gym](https://github.com/0xHY2049/speaking-gym) 的 Caddy 一起提供服务。服务器每 2 分钟同步一次 `main`，推送后稍等即可看到更新。

第一次安装（或修改了 `deploy/site.caddy` 之后）以 root 运行 `deploy/install.sh`。
