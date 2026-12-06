# Deployment

The independent production entry is https://api.haishengbulang.cn/games/deadthrottle/ . Existing /games/desert-escape/ stays untouched. Assumes the existing Nginx /games/ static root is /var/www.

On Ubuntu, download and inspect scripts/deploy-release.sh from the repository, then run with sudo and a published release tag. Requires curl, python3, sha256sum, flock. It downloads the GitHub Release ZIP, checks SHA256, rejects unsafe paths, stages extraction, checks key files, publishes an immutable release directory and atomically replaces only the DeadThrottle landing page. The landing page redirects to a version-specific path so old clients retain their assets. Re-run with a previous tag to roll back.

Verify both the landing URL and /games/deadthrottle/releases/<tag>/ return HTTP 200, then play in a real browser. No server credentials are stored in the repository. Server deployment is not automated remotely because SSH access has not been established.

GitHub CI runs Node tests, production build and Chromium smoke test. Release workflow publishes a new prerelease only after those checks. Real-device/human playtesting is still required.
