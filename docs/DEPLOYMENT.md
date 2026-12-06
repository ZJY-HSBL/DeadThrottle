# Deployment

Build with Node 22: npm install, npm test, npm run build. Vite uses relative URLs so the entire dist directory can be served below a subpath.

Target preview: https://api.haishengbulang.cn/games/deadthrottle-preview/
Target production: existing /games/desert-escape/ route only after approval and playtesting. Do not overwrite the current installation during alpha.

Upload versioned immutable artifacts to a staging directory; verify index.html, JS, SVG and browser startup, then atomically switch the production entry. Preserve previous versions for rollback. For nested version paths, keep entry and resource paths together (e.g. a directory symlink or versioned redirect). Ensure index is revalidated and immutable version assets can be cached. Do not place passwords or SSH keys in the repository.

GitHub Actions release workflow builds on a manually pushed v* tag and creates a GitHub Release. Server access and deployment credentials have not been configured.
