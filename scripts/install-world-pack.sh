#!/usr/bin/env bash
set -euo pipefail
[[ $(id -u) == 0 ]] || { echo 'Use sudo.' >&2; exit 1; }
zip="${1:?Usage: sudo bash install-world-pack.sh /path/DeadThrottle-WorldPack-v1.zip}"
expected=ef97a16360000a0201c91f9a2f74f8abf20849a4d6145d67beb290c307006c98
[[ "$(sha256sum "$zip" | cut -d' ' -f1)" == "$expected" ]] || { echo 'Archive hash mismatch.' >&2; exit 1; }
base=/var/www/games/deadthrottle
[[ -d "$base" && ! -L "$base" && ! -L "$base/art-pack" ]] || exit 1
install -d -m 755 "$base/art-pack"
exec 9>"$base/.deploy.lock"; flock 9
target="$base/art-pack/world-v1"
[[ ! -e "$target" ]] || { echo 'World pack already exists; not overwritten.'; exit 0; }
stage=$(mktemp -d "$base/art-pack/.world.XXXXXX")
trap 'rm -rf -- "$stage"' EXIT
python3 - "$zip" "$stage" <<'PY'
import hashlib,json,pathlib,sys,zipfile
names={k+'.webp' for k in 'camp desert river ridge bridge checkpoint factory rail city ring coast port'.split()}
src,dst=sys.argv[1:]
with zipfile.ZipFile(src) as z:
    m=json.loads(z.read('manifest.json'))
    if m['version']!=1 or set(m['files'])!=names or set(z.namelist())!=names|{'manifest.json','README.txt'}: raise SystemExit('Bad manifest')
    for n,h in m['files'].items():
        data=z.read(n)
        if hashlib.sha256(data).hexdigest()!=h: raise SystemExit('Bad hash: '+n)
        (pathlib.Path(dst)/n).write_bytes(data)
    (pathlib.Path(dst)/'manifest.json').write_text(json.dumps(m))
PY
chmod 755 "$stage"; chmod 644 "$stage"/*
mv -T "$stage" "$target"
echo 'Installed 12 distinct route background images.'
