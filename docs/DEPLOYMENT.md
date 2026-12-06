# Deployment

The independent production entry is https://api.haishengbulang.cn/games/deadthrottle/ . Existing /games/desert-escape/ stays untouched. Assumes the existing Nginx /games/ static root is /var/www.

On Ubuntu, download and inspect scripts/deploy-release.sh from the repository, then run with sudo and a published release tag. Requires curl, python3, sha256sum, flock. It downloads the GitHub Release ZIP, checks SHA256, rejects unsafe paths, stages extraction, checks key files, publishes an immutable release directory and atomically replaces only the DeadThrottle landing page. The landing page redirects to a version-specific path so old clients retain their assets. Re-run with a previous tag to roll back.

Verify both the landing URL and /games/deadthrottle/releases/<tag>/ return HTTP 200, then play in a real browser. No server credentials are stored in the repository. Server deployment is not automated remotely because SSH access has not been established.

GitHub CI runs Node tests, production build and Chromium smoke test. Release workflow publishes a new prerelease only after those checks. Real-device/human playtesting is still required.

## HD art pack (v0.4+)

Download the separately delivered `DeadThrottle-ArtPack-v1.zip`. Upload once to `/home/ubuntu/`. Run `sudo bash scripts/install-art-pack.sh /home/ubuntu/DeadThrottle-ArtPack-v1.zip` using the script from this revision. It verifies the whole archive and every sprite, and installs to `/var/www/games/deadthrottle/art-pack/v1/`, outside the immutable releases. Future compatible game versions reuse it. For local testing, unpack directly under `public/art-pack/v1/`. Art pack v1 SHA256: `3c47db4dfc23cd06d608ab9d6d095f79771bd840180ec5258afa7b425bc832d3`.

The current connector cannot upload local binary art into GitHub; the release archive is code-only. Browser tests use fixture images to exercise the loader. The actual art pack is independently validated, not yet installed or browser-tested on production.
