#!/usr/bin/env bash
set -euo pipefail
[[ $(id -u) == 0 ]] || { echo 'Use sudo.' >&2; exit 1; }
zip="${1:?Usage: sudo bash install-art-pack.sh /path/DeadThrottle-ArtPack-v1.zip}"
expected=3c47db4dfc23cd06d608ab9d6d095f79771bd840180ec5258afa7b425bc832d3
actual=$(sha256sum "$zip" | cut -d' ' -f1)
[[ "$actual" == "$expected" ]] || { echo 'Art pack SHA256 mismatch.' >&2; exit 1; }
base=/var/www/games/deadthrottle
[[ -d "$base" && ! -L "$base" ]] || { echo 'Install the game first.' >&2; exit 1; }
[[ ! -L "$base/art-pack" ]] || exit 1
install -d -m 755 "$base/art-pack"
exec 9>"$base/.deploy.lock"; flock 9
target="$base/art-pack/v1"
if [[ -e "$target" ]]; then echo 'Art pack v1 already exists; not overwritten.'; exit 0; fi
stage=$(mktemp -d "$base/art-pack/.incoming.XXXXXX")
trap 'rm -rf -- "$stage"' EXIT
python3 - "$zip" "$stage" <<'PY'
import hashlib,json,pathlib,sys,zipfile
src,dest=sys.argv[1:]
names=set('body wheel gun ram boost fuel crate barrel barricade concrete canister ammo sign landscape asphalt garage menu'.split())
expected={n+'.webp' for n in names}
with zipfile.ZipFile(src) as z:
    manifest=json.loads(z.read('manifest.json'))
    if manifest['version']!=1 or set(manifest['files'])!=expected or set(z.namelist())!=expected|{'manifest.json','README.txt'}:
        raise SystemExit('Invalid asset manifest')
    for n,h in manifest['files'].items():
        data=z.read(n)
        if hashlib.sha256(data).hexdigest()!=h: raise SystemExit('Corrupt asset: '+n)
        (pathlib.Path(dest)/n).write_bytes(data)
    (pathlib.Path(dest)/'manifest.json').write_text(json.dumps(manifest))
PY
chmod 755 "$stage"; chmod 644 "$stage"/*
mv -T "$stage" "$target"
echo 'HD art pack installed. Shared by all compatible game releases.'
