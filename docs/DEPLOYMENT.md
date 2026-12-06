# Deployment

Build with Node 22: npm install, npm test, npm run build. Vite uses relative URLs so the entire dist directory can be served below a subpath.

Target preview: https://api.haishengbulang.cn/games/deadthrottle-preview/
Target production: existing /games/desert-escape/ route only after approval and playtesting. Do not overwrite the current installation during alpha.

Upload versioned immutable artifacts to staging; verify index.html, JS, SVG and browser startup, then atomically switch the production entry. Preserve previous versions for rollback. Keep entry and resource paths together. Revalidate index; immutable version assets can be cached. Never place SSH credentials in the repository.

The alpha release workflow builds and tests a new package.json version on main, creates a GitHub prerelease with a ZIP and SHA256 checksum, and leaves existing release versions unchanged. It also supports manual dispatch. Increment the package version for a new release. Server access and deployment credentials are not configured.
