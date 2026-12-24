#!/usr/bin/env bash
# 在服务器上以 root 运行一次：下载网站，并让服务器每 2 分钟自动同步 GitHub 的 main 分支。
# 重复运行是安全的。
set -euo pipefail

DIR=/opt/sites/podour2cents
REPO=https://github.com/0xHY2049/podour2cents.git
GYM=/opt/speaking-gym

[ "$(id -u)" = 0 ] || { echo "please run as root"; exit 1; }

echo "==> website files"
install -d -o deploy -g deploy /opt/sites
if [ -d "$DIR/.git" ]; then
  sudo -u deploy git -C "$DIR" fetch -q origin main
  sudo -u deploy git -C "$DIR" reset -q --hard origin/main
else
  sudo -u deploy git clone -q --depth 1 -b main "$REPO" "$DIR"
fi
sudo -u deploy git -C "$DIR" log -1 --format='    %h %s'

echo "==> auto-update every 2 minutes"
cat > /etc/systemd/system/podour2cents-update.service <<UNIT
[Unit]
Description=Sync podour2cents.com from GitHub
After=network-online.target

[Service]
Type=oneshot
User=deploy
ExecStart=/bin/sh -c 'git -C $DIR fetch -q --depth 1 origin main && git -C $DIR reset -q --hard origin/main'
UNIT
cat > /etc/systemd/system/podour2cents-update.timer <<UNIT
[Unit]
Description=Sync podour2cents.com from GitHub

[Timer]
OnBootSec=1min
OnUnitActiveSec=2min

[Install]
WantedBy=timers.target
UNIT
systemctl daemon-reload
systemctl enable -q --now podour2cents-update.timer

echo "==> web server"
sudo -u deploy "$GYM/deploy/deploy.sh"
cd "$GYM"
grep -q '/srv/sites' docker-compose.yml || { echo "    Speaking Gym is not updated yet: its docker-compose.yml has no /srv/sites"; exit 1; }
# deploy.sh 不会因为 Caddyfile 内容变化而重启 Caddy，所以这里重启一次
sudo -u deploy docker compose --profile caddy restart caddy
sleep 3
sudo -u deploy docker compose --profile caddy exec -T caddy caddy validate --config /etc/caddy/Caddyfile >/dev/null 2>&1 \
  && echo "    ok" || { echo "    Caddy config problem:"; sudo -u deploy docker compose --profile caddy logs --tail=20 caddy; exit 1; }
