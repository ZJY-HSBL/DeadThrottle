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
printf 'Checking deployment lock...\n'
flock -w 5 9 || { echo 'Another deployment is holding the lock. Cancel or inspect it before retrying.' >&2; exit 1; }
work=$(mktemp -d)
stage=""
entry=""
site_entry=""
trap 'rm -rf -- "$work"; if [[ -n "$stage" ]]; then rm -rf -- "$stage"; fi; if [[ -n "$entry" ]]; then rm -f -- "$entry"; fi; if [[ -n "$site_entry" ]]; then rm -f -- "$site_entry"; fi' EXIT
target="$base/releases/$version"
if [[ ! -d "$target" ]]; then
  download() {
    local name="$1" code
    printf 'Downloading %s / %s...\n' "$version" "$name"
    if ! code=$(curl --http1.1 --fail --show-error --progress-bar --location --retry 2 --retry-max-time 60 --connect-timeout 10 --max-time 45 --write-out '%{http_code}' "$repo/$version/$name" -o "$work/$name"); then
      if [[ "$code" == 404 ]]; then echo "Release asset not published: $version/$name. Check GitHub Releases; no files changed." >&2; else echo "Download failed (HTTP $code). Current site unchanged." >&2; fi
      exit 1
    fi
  }
  download deadthrottle-web.zip
  download SHA256SUMS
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
