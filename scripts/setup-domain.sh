#!/usr/bin/env bash
# One-time activation of the dedicated DeadThrottle host. Run only on the game server.
set -euo pipefail
umask 022
[[ "$(id -u)" == 0 ]] || { echo "Run with sudo." >&2; exit 1; }
domain=deadthrottle.haishengbulang.cn
expected_ip=124.222.68.175
base=/var/www/games/deadthrottle
site="$base/site"
conf=/etc/nginx/conf.d/deadthrottle-domain.conf
for cmd in nginx systemctl python3 getent certbot; do
  command -v "$cmd" >/dev/null || { echo "Missing $cmd. Install it before running setup." >&2; exit 1; }
done
getent ahostsv4 "$domain" | awk '{print $1}' | grep -Fxq "$expected_ip" || { echo "DNS not ready: add A record $domain -> $expected_ip first." >&2; exit 1; }
[[ -d "$base/releases" && ! -L "$base" && ! -L "$base/releases" && ! -L "$site" ]] || { echo "Existing game install missing or unsafe." >&2; exit 1; }
version="$(python3 - "$base/index.html" <<'PY'
import pathlib,re,sys
s=pathlib.Path(sys.argv[1]).read_text()
m=re.search(r'\./releases/(v\d+\.\d+\.\d+(?:-[A-Za-z0-9.-]+)?)/',s)
if not m: raise SystemExit('Cannot identify current installed release')
print(m.group(1))
PY
)"
[[ -s "$base/releases/$version/index.html" ]] || { echo "Current release missing." >&2; exit 1; }
nginx -t
if [[ ! -f "$conf" ]] && nginx -T 2>/dev/null | grep -E "^[[:space:]]*server_name[[:space:]].*deadthrottle\.haishengbulang\.cn([[:space:];]|$)" >/dev/null; then
  echo "Existing server block for $domain; refusing to replace it." >&2; exit 1
fi
[[ ! -e "$conf" || -f "$conf" && ! -L "$conf" ]] || exit 1
install -d -m 755 "$site" "$site/.well-known/acme-challenge"
temp=$(mktemp -d)
trap 'rm -rf -- "$temp"' EXIT
cat > "$temp/deploy-release.sh" <<'DEPLOY_SCRIPT'
#!/usr/bin/env bash
# Deploy a verified public release into the independent DeadThrottle URL.
set -euo pipefail
umask 022
[[ "$(id -u)" == 0 ]] || { echo "Run with sudo." >&2; exit 1; }
version="${1:-v0.2.0-alpha}"
[[ "$version" =~ ^v[0-9]+\.[0-9]+\.[0-9]+(-[A-Za-z0-9.-]+)?$ ]] || { echo "Invalid version" >&2; exit 1; }
base=/var/www/games/deadthrottle
repo=https://github.com/ZJY-HSBL/DeadThrottle/releases/download
for cmd in curl python3 sha256sum flock; do command -v "$cmd" >/dev/null || { echo "Missing dependency: $cmd" >&2; exit 1; }; done
[[ ! -L "$base" ]] || { echo "Refusing symlink deployment root" >&2; exit 1; }
install -d -m 755 "$base/releases"
[[ ! -L "$base/releases" ]] || { echo "Refusing symlink release root" >&2; exit 1; }
exec 9>"$base/.deploy.lock"
flock 9
work=$(mktemp -d)
stage=""
entry=""
site_entry=""
trap 'rm -rf -- "$work"; if [[ -n "$stage" ]]; then rm -rf -- "$stage"; fi; if [[ -n "$entry" ]]; then rm -f -- "$entry"; fi; if [[ -n "$site_entry" ]]; then rm -f -- "$site_entry"; fi' EXIT
target="$base/releases/$version"
if [[ ! -d "$target" ]]; then
  curl --http1.1 --fail --silent --show-error --location --retry 6 --retry-all-errors --connect-timeout 15 --max-time 240 "$repo/$version/deadthrottle-web.zip" -o "$work/deadthrottle-web.zip"
  curl --http1.1 --fail --silent --show-error --location --retry 6 --retry-all-errors --connect-timeout 15 --max-time 60 "$repo/$version/SHA256SUMS" -o "$work/SHA256SUMS"
  (cd "$work"; grep -E '^[a-fA-F0-9]{64}  deadthrottle-web\.zip$' SHA256SUMS > expected; sha256sum -c expected)
  stage=$(mktemp -d "$base/releases/.incoming.XXXXXX")
  python3 - "$work/deadthrottle-web.zip" "$stage" <<'PY'
import pathlib, stat, sys, zipfile
archive, dest = sys.argv[1:]
with zipfile.ZipFile(archive) as z:
    for member in z.infolist():
        p = pathlib.PurePosixPath(member.filename)
        if p.is_absolute() or '..' in p.parts or stat.S_ISLNK(member.external_attr >> 16):
            raise SystemExit('Unsafe archive member')
    z.extractall(dest)
PY
  [[ -s "$stage/index.html" && -d "$stage/assets" && -s "$stage/art/logo.svg" ]]
  chmod -R a+rX "$stage"
  chmod 755 "$stage"
  mv -T "$stage" "$target"
  stage=""
fi
[[ ! -L "$target" && -s "$target/index.html" && -d "$target/assets" && -s "$target/art/logo.svg" ]] || { echo "Invalid release directory" >&2; exit 1; }
# The dedicated hostname serves an atomic stable index with a versioned HTML base.
# Old tabs retain access to their original immutable assets.
[[ ! -L "$base/site" ]] || { echo "Refusing symlink site root" >&2; exit 1; }
install -d -m 755 "$base/site"
site_entry=$(mktemp "$base/site/.index.XXXXXX")
python3 - "$target/index.html" "$site_entry" "$version" <<'PY'
import pathlib,re,sys
src,dst,version=sys.argv[1:]
html=pathlib.Path(src).read_text(encoding='utf-8')
if re.search(r'<base\b',html,re.I): raise SystemExit('Unexpected existing base element')
html,count=re.subn(r'(<head\b[^>]*>)',lambda m:m[0]+'\n<base href="/releases/'+version+'/">',html,count=1,flags=re.I)
if count!=1: raise SystemExit('Release HTML missing head')
pathlib.Path(dst).write_text(html,encoding='utf-8')
PY
chmod 644 "$site_entry"
mv -T "$site_entry" "$base/site/index.html"
site_entry=""
entry=$(mktemp "$base/.index.XXXXXX")
cat > "$entry" <<HTML
<!doctype html><html lang="en"><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=./releases/$version/"><meta name="viewport" content="width=device-width"><title>DeadThrottle</title><p><a href="./releases/$version/">Launch DeadThrottle $version</a></p></html>
HTML
chmod 644 "$entry"
mv -T "$entry" "$base/index.html"
entry=""
printf 'Installed %s. Stable domain: https://deadthrottle.haishengbulang.cn/ (after DNS/TLS setup).\n' "$version"
printf 'Legacy entry: https://api.haishengbulang.cn/games/deadthrottle/\n'
printf 'Previous release directories retained for rollback. No Nginx configuration changed.\n'

DEPLOY_SCRIPT
# Preserve the user's existing command and provide a permanent command.
install -m 755 "$temp/deploy-release.sh" /usr/local/sbin/deadthrottle-deploy
install -m 755 "$temp/deploy-release.sh" /tmp/deadthrottle-deploy.sh
/usr/local/sbin/deadthrottle-deploy "$version"
cat > "$temp/save-transfer.html" <<'SAVE_HTML'
<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>DeadThrottle 存档迁移</title><style>body{max-width:720px;margin:40px auto;padding:20px;background:#1a201d;color:#e6d6b6;font:16px/1.6 system-ui,sans-serif}textarea{box-sizing:border-box;width:100%;height:200px;background:#111714;color:#e6d6b6;padding:12px}button,a{display:inline-block;margin:8px 6px 8px 0;padding:10px;background:#b99653;color:#171b16;border:0;font-weight:bold}a{text-decoration:none}#status{color:#d5b675}</style></head><body><h1>DeadThrottle 存档迁移</h1><p>在旧网址导出，再到新网址粘贴导入。只处理本游戏的本地存档，不上传任何数据。</p><p id="origin"></p><textarea id="data" aria-label="存档数据" spellcheck="false"></textarea><br><button id="export">读取当前域名存档</button><button id="copy">复制存档</button><button id="import">导入并保存</button><p id="status" role="status"></p><a href="https://deadthrottle.haishengbulang.cn/save-transfer.html">新域名迁移页</a><a href="https://api.haishengbulang.cn/games/deadthrottle/save-transfer.html">旧域名迁移页</a><a href="https://deadthrottle.haishengbulang.cn/">进入新版游戏</a><script>(()=>{'use strict';const k='deadthrottle.save.v1',lk='deadthrottle.lang',q=id=>document.getElementById(id),msg=s=>q('status').textContent=s;q('origin').textContent=location.origin;q('export').onclick=()=>{try{const raw=localStorage.getItem(k);if(!raw){msg('当前域名没有存档');return}q('data').value=JSON.stringify({format:'DeadThrottle-save-v1',save:JSON.parse(raw),lang:localStorage.getItem(lk)});msg('已读取存档，请复制')}catch{msg('存档读取失败')}};q('copy').onclick=async()=>{q('data').select();try{await navigator.clipboard.writeText(q('data').value);msg('已复制')}catch{msg('请手动复制已选中的文本')}};q('import').onclick=()=>{try{const raw=q('data').value;if(raw.length>100000)throw Error();const p=JSON.parse(raw);if(p.format!=='DeadThrottle-save-v1'||!p.save||!Number.isSafeInteger(p.save.cash)||p.save.cash<0||!Number.isSafeInteger(p.save.day)||p.save.day<1||!p.save.up||typeof p.save.up!=='object')throw Error();const old=localStorage.getItem(k);if(old&&!confirm('当前域名已有存档。是否覆盖？'))return;if(old)localStorage.setItem(k+'.migration-backup',old);localStorage.setItem(k,JSON.stringify(p.save));if(p.lang==='zh'||p.lang==='en')localStorage.setItem(lk,p.lang);msg('导入成功。关闭其他游戏标签页并重新打开游戏。')}catch{msg('导入失败：请检查存档格式或浏览器存储权限')}}})();</script></body></html>
SAVE_HTML
install -m 644 "$temp/save-transfer.html" "$base/save-transfer.html"
install -m 644 "$temp/save-transfer.html" "$site/save-transfer.html"
# Roll back only this dedicated config if syntax or reload fails.
publish_conf(){
  local source="$1"
  local previous="$temp/previous.conf"
  rm -f "$previous"
  if [[ -f "$conf" ]]; then cp -p "$conf" "$previous"; fi
  install -m 644 "$source" "$conf"
  if ! nginx -t || ! nginx -T 2>/dev/null | grep -F "# configuration file $conf:" >/dev/null || ! systemctl reload nginx; then
    if [[ -f "$previous" ]]; then cp -p "$previous" "$conf"; else rm -f "$conf"; fi
    nginx -t && systemctl reload nginx || true
    echo "Dedicated configuration not applied; reverted its changes." >&2
    return 1
  fi
}
cat > "$temp/http.conf" <<'NGINX_HTTP'
# DeadThrottle dedicated host; managed by setup-domain.sh
server {
    listen 80;
    server_name deadthrottle.haishengbulang.cn;
    root /var/www/games/deadthrottle/site;
    location ^~ /.well-known/acme-challenge/ { try_files $uri =404; }
    location / { return 301 https://deadthrottle.haishengbulang.cn$request_uri; }
}
NGINX_HTTP
# Do not remove a working HTTPS server during repeat setup.
if [[ ! -s "/etc/letsencrypt/live/$domain/fullchain.pem" || ! -s "/etc/letsencrypt/live/$domain/privkey.pem" ]]; then
  publish_conf "$temp/http.conf"
  certbot certonly --webroot -w "$site" -d "$domain" --keep-until-expiring
fi
[[ -s "/etc/letsencrypt/live/$domain/fullchain.pem" && -s "/etc/letsencrypt/live/$domain/privkey.pem" ]] || { echo "Certificate missing." >&2; exit 1; }
cp "$temp/http.conf" "$temp/https.conf"
cat >> "$temp/https.conf" <<'NGINX_HTTPS'
server {
    listen 443 ssl;
    server_name deadthrottle.haishengbulang.cn;
    ssl_certificate /etc/letsencrypt/live/deadthrottle.haishengbulang.cn/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/deadthrottle.haishengbulang.cn/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    root /var/www/games/deadthrottle/site;
    index index.html;
    location = / { add_header Cache-Control "no-store" always; try_files /index.html =404; }
    location = /index.html { add_header Cache-Control "no-store" always; }
    location /releases/ { alias /var/www/games/deadthrottle/releases/; }
    location /art-pack/ { alias /var/www/games/deadthrottle/art-pack/; add_header Cache-Control "no-cache" always; }
    location ~ /\. { deny all; }
    location / { try_files $uri =404; }
}
NGINX_HTTPS
publish_conf "$temp/https.conf"
install -d -m 755 /etc/letsencrypt/renewal-hooks/deploy
cat > "$temp/reload-nginx" <<'HOOK'
#!/bin/sh
case " $RENEWED_DOMAINS " in
  *" deadthrottle.haishengbulang.cn "*) nginx -t && systemctl reload nginx ;;
esac
HOOK
install -m 755 "$temp/reload-nginx" /etc/letsencrypt/renewal-hooks/deploy/50-deadthrottle-nginx
echo "Dedicated host configured. Verify https://deadthrottle.haishengbulang.cn/ in a browser."
echo "Old-origin save export: https://api.haishengbulang.cn/games/deadthrottle/save-transfer.html"
echo "New-origin import: https://deadthrottle.haishengbulang.cn/save-transfer.html"
echo "Future releases: sudo deadthrottle-deploy vX.Y.Z-alpha"
