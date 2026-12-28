<p align="center"><img src="public/art/logo.svg" width="560" alt="DeadThrottle"></p>

# DeadThrottle

A side-scrolling driving game set in an abandoned industrial wasteland. Drive through infected territory, earn cash and spend it on vehicle upgrades before the next run.

[Web version](https://deadthrottle.haishengbulang.cn/) · [Releases](https://github.com/ZJY-HSBL/DeadThrottle/releases)

## Current build — v0.14.1-alpha

The alpha includes fuel-limited runs, moving infected, garage upgrades and persistent progress. Vehicle motion uses fixed-step physics with layered artwork, stylized detachable parts, and synthesized engine and impact sounds. Production art and human playtesting are still pending.

## Production website

The production URL is listed above. DNS and HTTPS are configured by the operator; browser acceptance remains pending. The legacy API-hosted entry remains available. See [deployment](docs/DEPLOYMENT.md) for setup and local save transfer.

## Run

Node.js 22 recommended.

```sh
npm install
npm run dev
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm run preview
```

Keyboard: W / Up accelerate; S / Down brake; A / D or Left / Right balance; Shift boost. Escape pauses. Touch controls appear on touch devices.

See [development log](docs/DEVELOPMENT_LOG.md), [art direction](docs/ART_BIBLE.md), and [deployment](docs/DEPLOYMENT.md).

Original project assets; commercial distribution rights reserved. Third-party libraries retain their licenses.

## HD art pack

The v1 raster art pack is separately distributed; install it once on the server or unpack it under `public/art-pack/v1/` for local builds. The game automatically detects it and otherwise uses legacy art. See deployment documentation. The GitHub ZIP is code-only and does not include the separate binary artwork.

The optional `DeadThrottle-WorldPack-v1.zip` contains twelve distinct route backgrounds. Four are panoramic source images; eight are low-resolution interim concept crops. Install the pack once into `art-pack/world-v1/` on the server or `public/art-pack/world-v1/` locally. It is separately distributed, not embedded in the GitHub release.

## Fleet art v2

Separate optional FleetPack-v2 contains six wheel-less raster bodies, six maximum-build concept previews (not gameplay sprites), and a 2172×724 camp panorama. The renderer uses explicit axle anchors and independent physics wheels. Vehicle ownership now depends only on cash; each vehicle has its own upgrades. Older shared upgrades are assigned to the active car on migration, not duplicated.

UpgradePack-v3 contains 36 unique original raster part sprites (six per vehicle), 30 measured body mounting points, and source-alpha part contact anchors. It requires FleetPack-v2 for calibrated bodies. Without the new pack, legacy raster parts use the corrected attachment coordinates; no fake rectangle engine is drawn on HD bodies. Upgrade levels scale the parts, not the contact coordinates. Vehicle-specific tires rotate with the existing physics wheels. Full new art is separately distributed.

CharacterPack-v1 adds four raster infected appearances with two state poses each, plus a four-pose survivor driver. Driver is clipped to six calibrated FleetPack-v2 cabin windows, follows the chassis, and reacts to throttle/brake/boost/impact. The pack is separate; two-pose infected motion is not a full walk cycle, and old physical fragment effects remain unchanged.

### Illustrated campaign atlas

CampaignMap-v1 adds a 1672×941 original wasteland landscape, separate from the live route overlay. Install the separate pack into `art-pack/campaign-map-v1/` on the server or `public/art-pack/campaign-map-v1/` locally. The game retains the schematic fallback if the pack is unavailable. No campaign progression or economy changes.

SiegePack-v1: 44 independently cropped transparent WebP assets, three visual equipment tiers, eight illustrated buildings, modular bridge pieces and wreck piles. Install separately under `art-pack/siege-v1/`. Bridge decks warn then fall, a continuous lower route remains, and climbable wreck slopes are represented by terrain collisions. Full route playthrough is a separate CI workflow; failed runs are not treated as clearance proof.

Explosive red-marked barrels can be triggered by collision or the automatic gun and propagate chain reactions. Arcade area damage affects infected, nearby destructible props and player integrity. Scene backdrop now fills the viewport, structures are smaller midground facades, and road surface is separated from the lower earth layer. No new resource pack required for this build.

Audio: six procedural engine profiles, speed/load-dependent wind and road layers, twelve ambient profiles, boost ignition/stop, gear-change, landing, bridge warning/fall, low fuel and empty-ammo cues. Layered event synthesis and compressor/voice budget; mute persists locally. No external recordings or asset pack needed. Actual speaker/headphone mixing acceptance pending.

Authored obstacle assemblies now include free dynamic wood planks resting on crate supports, stackable crates and three-body wreck stacks. Support displacement or destruction wakes the structure; ordinary random props are excluded from these encounter zones. Existing fixed wreck slopes remain as separate route obstacles.

Stages 7–12 include long dual-level viaducts, intact / initially broken / locally fragile variants, separate upper and lower encounter sets and lane-aware vehicle collision masks. HUD reports the active level. No new art pack required; pier art is optional.

Campaign encounter design: 48 chapter scores across 12 stages, with ordered authored motifs for roadblocks, infected groups, chainable barrel hazards, supply caches and clear-road intervals. Motifs repeat along long chapters at terrain-checked spacing; primary campaign placements are deterministic. Existing physical assemblies and dual-level crossings remain independent.
