# Deployment

## Dedicated domain (one-time activation)

Permanent intended URL: https://deadthrottle.haishengbulang.cn/ . DNS A record: `deadthrottle` → `124.222.68.175`. Ensure inbound TCP 80/443 and an installed Certbot with webroot support. Download and inspect `scripts/setup-domain.sh`, upload it to the server, then run `sudo bash /home/ubuntu/setup-domain.sh`. It detects the currently installed release from the legacy landing page, replaces the old deployment command with a compatible version, creates a dedicated Nginx server block only, obtains a dedicated TLS certificate, checks Nginx and reverts that block on configuration failure. It does not redirect or modify unrelated sites. Verify the new URL after activation; no claim of DNS or live server activation is made by this commit.

Future updates: `sudo deadthrottle-deploy vX.Y.Z-alpha` (or the updated `/tmp/deadthrottle-deploy.sh`). Roll back using a prior installed tag. The new root serves a no-store atomic index containing a versioned HTML base, so the address stays fixed and existing open tabs can still retrieve immutable release assets. Shared art packs remain under the same physical directory. The old URL retains its existing version redirect.

Browser localStorage is origin-isolated. In the same browser, export from https://api.haishengbulang.cn/games/deadthrottle/save-transfer.html and copy the text into https://deadthrottle.haishengbulang.cn/save-transfer.html; import explicitly, then close other game tabs and reopen. Existing destination save is backed up if overwritten. No data is sent to a server. Do not import an untrusted save. 

The independent production entry is https://api.haishengbulang.cn/games/deadthrottle/ . Existing /games/desert-escape/ stays untouched. Assumes the existing Nginx /games/ static root is /var/www.

On Ubuntu, download and inspect scripts/deploy-release.sh from the repository, then run with sudo and a published release tag. Requires curl, python3, sha256sum, flock. It downloads the GitHub Release ZIP, checks SHA256, rejects unsafe paths, stages extraction, checks key files, publishes an immutable release directory and atomically replaces only the DeadThrottle landing page. The landing page redirects to a version-specific path so old clients retain their assets. Re-run with a previous tag to roll back.

Verify both the landing URL and /games/deadthrottle/releases/<tag>/ return HTTP 200, then play in a real browser. No server credentials are stored in the repository. Server deployment is not automated remotely because SSH access has not been established.

GitHub CI runs Node tests, production build and Chromium smoke test. Release workflow publishes a new prerelease only after those checks. Real-device/human playtesting is still required.

## HD art pack (v0.4+)

Download the separately delivered `DeadThrottle-ArtPack-v1.zip`. Upload once to `/home/ubuntu/`. Run `sudo bash scripts/install-art-pack.sh /home/ubuntu/DeadThrottle-ArtPack-v1.zip` using the script from this revision. It verifies the whole archive and every sprite, and installs to `/var/www/games/deadthrottle/art-pack/v1/`, outside the immutable releases. Future compatible game versions reuse it. For local testing, unpack directly under `public/art-pack/v1/`. Art pack v1 SHA256: `3c47db4dfc23cd06d608ab9d6d095f79771bd840180ec5258afa7b425bc832d3`.

The current connector cannot upload local binary art into GitHub; the release archive is code-only. Browser tests use fixture images to exercise the loader. The actual art pack is independently validated, not yet installed or browser-tested on production.

## World background pack (v0.7.1+)

`DeadThrottle-WorldPack-v1.zip`, SHA256 `ef97a16360000a0201c91f9a2f74f8abf20849a4d6145d67beb290c307006c98`. Copy once to `/home/ubuntu/`. Use `scripts/install-world-pack.sh /home/ubuntu/DeadThrottle-WorldPack-v1.zip` with sudo. The installer verifies archive hash and each of the 12 named images, then publishes `/var/www/games/deadthrottle/art-pack/world-v1/` atomically. The new world art is optional and independent of the previous HD art pack. Four wide panoramas and eight interim concept crops, not finished production art. No Nginx changes needed.

## FleetPack-v2 (v0.8+)

Upload `DeadThrottle-FleetPack-v2.zip` once, verify SHA256 `1583bfb11495b5988f09b2e3f159a6559a6ec61494531b60d2be997c5909a005`, extract into `/var/www/games/deadthrottle/art-pack/fleet-v2/`, and grant read access. Contains manifest, six wheel-less raster bodies, six concept previews and new camp background. Existing art packs remain compatible. No nginx changes.

## UpgradePack-v3 (v0.8.1+)

SHA256 `04777f12c282505da00bfa856b7dabd06fe66322c329f5f658e4f222f1752b9f`. Install into `/var/www/games/deadthrottle/art-pack/upgrades-v3/` alongside installed FleetPack-v2. Includes 36 WebP sprites and measured anchors in manifest. Do not delete v1 or fleet-v2. New game requires no nginx changes. With new pack absent, calibrated old part mounting is still used for installed HD bodies.

## CharacterPack-v1 (v0.9+)

Upload `DeadThrottle-CharacterPack-v1.zip` into `/home/ubuntu/`. Archive SHA256 `7b677a6f63df4cef71e71c3487767ffcbfb6928111da376fafa7e109f5440c33`. Extract into `/var/www/games/deadthrottle/art-pack/characters-v1/`; grant read access. Twelve transparent WebP sprites plus manifest. FleetPack-v2 is required for visible calibrated cabin driver. Existing game assets remain intact. No nginx changes.

## CampaignMap-v1 (v0.9.1+)

Upload `DeadThrottle-CampaignMap-v1.zip` to `/home/ubuntu/`. Archive SHA256 `239badcbf8f81ba07a386078331d3000ba0ed061fecb35db4b553b350690f1f4`. Extract to `/var/www/games/deadthrottle/art-pack/campaign-map-v1/`, grant read access and reload. Contains `campaign-map.webp` (1672×941) and `manifest.json`. Old packs remain intact; no nginx changes. The binary image is distributed separately from the source release.

## SiegePack-v1 (0.10.1+)

`DeadThrottle-SiegePack-v1.zip` SHA256 `419274355ba803a345df79e35877a9d90cf98171b57cea3f6457d4965eb3a566`. Extract into `/var/www/games/deadthrottle/art-pack/siege-v1/`, grant read permissions. 44 WebP images and a manifest. Existing fleet and upgrade packs supply calibrated body mount points; do not delete them. Uses same stable domain. Without pack, fallback drawings remain. Individual asset integrity was recorded in manifest; browser loader checks declared dimensions.
