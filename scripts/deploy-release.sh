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
trap 'rm -rf -- "$work"; if [[ -n "$stage" ]]; then rm -rf -- "$stage"; fi; if [[ -n "$entry" ]]; then rm -f -- "$entry"; fi' EXIT
target="$base/releases/$version"
if [[ ! -d "$target" ]]; then
  curl --fail --silent --show-error --location --retry 3 --connect-timeout 15 --max-time 240 "$repo/$version/deadthrottle-web.zip" -o "$work/deadthrottle-web.zip"
  curl --fail --silent --show-error --location --retry 3 --connect-timeout 15 --max-time 60 "$repo/$version/SHA256SUMS" -o "$work/SHA256SUMS"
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
entry=$(mktemp "$base/.index.XXXXXX")
cat > "$entry" <<HTML
<!doctype html><html lang="en"><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=./releases/$version/"><meta name="viewport" content="width=device-width"><title>DeadThrottle</title><p><a href="./releases/$version/">Launch DeadThrottle $version</a></p></html>
HTML
chmod 644 "$entry"
mv -T "$entry" "$base/index.html"
entry=""
printf 'Installed %s. Open https://api.haishengbulang.cn/games/deadthrottle/\n' "$version"
printf 'Previous release directories retained for rollback. No Nginx configuration changed.\n'
