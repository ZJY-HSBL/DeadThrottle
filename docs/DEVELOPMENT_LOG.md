# Development log

## 2026-12-08 — v0.14.1-alpha / screenshot-driven defects

Operator screenshots show upright plank blocking a truck, fixed wreck pile art below a bare collision hump, blocky ground texture seams and excessively soft city/rail scenery. Added deck-angle hinge release and steep-plank contact wear, continuous contour-aligned road rendering, clipped/remapped wreck pile art, soil patches and a deterministic midground detail pass. No source background art replacement, no claims of visual acceptance, no changes to saves or economy. Retest the full campaign and all automated tests. Truck-specific user drive behavior still requires real browser playtesting.

## 2026-12-08 — v0.14.0-alpha / authored encounter pacing

v0.13.0 build, browser tests, full 12-stage route and Release passed. Replaced canonical campaign primary-road random spawns with 48 chapter scores compiled from thirteen hand-authored encounter motifs. Longer stages repeat motifs at controlled spacing; this is not a fully handcrafted coordinate-by-coordinate map. Main road has fixed prop and infected positions, explicit recovery beats, supply caches, and geometry/assembly exclusion checks; random remains for phase and physics feedback. Existing custom-stage generator retained for independent fixtures. HUD shows encounter name and full-route reports include count. No new art, save or economy changes. Full regression and player-build balance acceptance pending.

## 2026-12-08 — v0.13.0-alpha / dual-level viaducts

v0.12.0 final hinge revision passed build, browser tests, release and full max-build normal campaign. Added one extended viaduct per stage 7–12, using three deck states and a 210px lower route. Separate upper/lower props, infected and pickups; dedicated deck collision category allows lower car through underside without turning off the bridge for other entities. Lane is latched to lower once descended until leaving viaduct. Bridge piers/railings are visual only, not drive-blocking. Upper and lower contacts tested in a synthetic world; full route run tracks actual level occupancy. Still no player-select menu or separate horizontal branch, no claim all vehicles/difficulties pass. Existing short bridge mechanics retained. No new binary art.

## 2026-12-08 — v0.12.0-alpha / physical obstacle assemblies

v0.11.0 CI and Release completed successfully. Last physical run (v0.10.3, unchanged in presentation-only v0.11.0) cleared 11/12, stage 5 stopped at 1916m near an initially broken gap. Added authored ramp/crate/wreck encounters, independent movable bodies, physically resting plank, support displacement/collapse tracking, audible collapse feedback, reserved random prop zones and plank contact traction. The existing fixed wreck hills remain; new three-body wreck stacks are distinct. For initially broken bridge gaps omit the downstream floating deck to avoid trapping the bypass. Tests exercise support movement and gravity-driven plank fall, not proof every ramp is passable. Full route simulation reruns; human gameplay and visual acceptance pending.

## 2026-12-08 — v0.11.0-alpha / driving presentation

Original-game reference screenshots provided by the operator motivated a compact top route indicator and bottom-centered gauges. Implemented original three-dial UI preserving all live status values, previous best marker, current position marker, touch controls and version stamp. Camera now smoothly tracks vertical motion and uses speed look-ahead; background has bounded parallax overscan and terrain extends beyond the bottom edge. No changes to physics, rewards, save schema or original art packs. Tests cover HUD placement and camera/gauge functions. Actual browser screenshot with installed art packs remains pending. Next milestone: physically supported movable plank/crate structures, then authored dual-level routes.

## 2026-12-08 — v0.10.4-alpha / dynamic audio pass

Expanded Web Audio graph to vehicle-specific engine layers, independent continuous wind/road/jet/ambient layers, event synthesis, cached noise, voice budget and compressor. Added real simulation event transitions, persistent mute, pause/menu fade and mix regression tests. All effects are procedural approximations; no licensed sample packs, recorded ambience or music. Physical simulation unchanged. Human listening and production verification remain pending. Canonical deployment uses fixed domain and existing deploy command.

## 2026-12-07 — v0.10.3-alpha / chassis and remaining stuck points

v0.10.2 release published; build/test green after fixture correction. Full route report cleared 10/12 (stage 9 stuck at 7095m amidst overlapping concrete/crate/barricade; stage 11 stuck at 3653m near bypass ascent, no props within 160px). Player screenshots still show the pre-0.10.2 360km/h dial and horizon seam, plus displaced wheels. Replace radial-only suspension limit with chassis-local bounded compression and extension, iterative mass-weighted correction, limited vertical penetration recovery. Add sustained contact wear for breakables, slope-dependent grounded low-speed force, prop separation and build identifier in HUD. Six-vehicle displaced-axle test and full route re-run requested. No new assets or server changes; real browser validation remains outstanding.

## 2026-12-07 — v0.10.2-alpha / visual composition and explosive hazards

Previous full-route run: 6/12 cleared. Stuck at stage 7 4652m, 8 4338m, 9 6633m, 10 4606m, 11 3663m, 12 8218m; fuel/health remained. Player screenshot showed hard horizon seam from fixed backdrop height, oversized facade and repeated asphalt. Corrected background coverage, facade scale/grounding, road texture band and shake ordering. Decorative buildings no longer have hidden overhead blockers; true overhead obstacle art/collision matching remains future work. Added game-only barrel blast system, deterministic trigger queue, auto-gun nearest target, range damage, chained effects, capped particles and low-frequency sound. Improved low-speed grounded propulsion, lighter wreck/cargo and spaced clusters, one-way deck access. Re-run full simulation with exact failure diagnostics, not yet confirmed. Continue from actual CI reports. No server configuration changes.

## 2026-12-07 — v0.10.1-alpha / siege environment

44 transparent WebP crops produced from four original generated sheets. Three equipment appearances, shared tiers across six vehicles (old vehicle-specific mounts retained). Introduced bridge segment warning/falling states, continuous lower bypass, climbable wreck pile profiles, asset-backed building composition and independent full-route physical simulation workflow. Falling deck sensors are a deliberate anti-trap simplification, wreck slopes are fixed terrain rather than fully dynamic stacked rigid bodies. Geometry and state regression tests added; full-route success, real sprite mounting and production visual acceptance not yet confirmed. Separate binary asset install required. Next: use actual route report to balance fuel, obstacles and vehicle handling; refine bridge art and collision matching, dynamic wreck clusters, individual vehicle equipment silhouettes.

## 2026-12-07 — v0.10.0-alpha / first route overhaul

Replaced the fixed chassis boost force with mass-scaled bounded thrust applied across chassis and wheels, with ten-level profile. Added 48 geographically themed route sections, structures and overhead collision, independent obstacle clusters, road props and section HUD; reused installed art and interim structural drawing, with clearance and gap exclusion checks. Added actual fixed-step comparison regression and authored route tests. No save reset or server changes. Still outstanding: full route playthrough, independently illustrated sections, recoverable bridge routes, collapsing bridge dynamics, and production visual acceptance. Canonical site is https://deadthrottle.haishengbulang.cn/ . Continue from repository logs and current main, preserve immutable release tags.

## 2026-12-07 — Dedicated domain deployment infrastructure

Added one-time dedicated Nginx/TLS setup, atomic stable root index with immutable versioned asset base, persistent deploy command, retry-all-errors HTTP/1.1 downloads, and explicit localStorage origin migration page. Old site and shared art directories retained. DNS, HTTPS certificate and remote server activation still require operator access. No gameplay version bump.

## 2026-12-07 — v0.9.1-alpha

Prepared a clean AI-generated 1672×941 continuous inland-to-port illustration with no baked UI. Encoded WebP and packed separately. Added validated loading, calibrated geographic node coordinates, curved progress-aware route lines, compact mission details and difficulty controls. Preserved save data and existing node click flow. CI uses a synthetic map fixture; the real illustration has not yet been rendered on production. Binary map pack requires separate upload.

## 2026-12-06 — v0.9.0-alpha

Processed approved character sheets into 12 alpha WebP sprites; corrected background extraction that initially removed dark clothing. Calibrated six actual FleetPack-v2 cabin polygons and composed offline previews. Added displacement-driven two-pose infected display, four driver poses and clipped cabin drawing; preserved physics, economy and saves. Existing fragment effects unchanged. Added manifest, pose and clipping tests, browser fixture. CharacterPack-v1 separately distributed, no server deployment yet.

## 2026-12-06 — v0.8.2-alpha

Corrected garage preview ground baseline to y=535, matching the installed workshop image and previous hatchback wheel-bottom height. The v0.8.1 calibration pack is unchanged. CI pending; no production deployment.

## 2026-12-06 — v0.8.1-alpha

User screenshot showed floating turret, fuel tank, bumper and placeholder engine. Measured the actual alpha silhouette of each of six HD bodies and the actual contact point of each of 36 new vehicle-specific upgrade sprites. Replaced top-edge offsets with exact body-space anchor mapping; all ten levels preserve contact. Added per-car shop icons, upgraded wheels and corrected garage stance. Independently composed and visually inspected six cars at levels 3 and 10. Assets remain separate from code release due to binary transfer limits; no production deployment. Individual levels resize each car's own part artwork, not ten separately drawn pieces per part. CI pending.

## 2026-12-06 — v0.8.0-alpha

Reviewed Earn to Die gameplay description and separated vehicle purchases from route unlocks. Each car has its own upgrade state; former shared upgrades migrate to active car only. Added real-time SVG instrument cluster with 0–360 km/h scale, fuel needle and low-fuel alert. Game speed derived from 60 Hz, ten world pixels/metre. Generated wheel-less body sheet, cropped six raster vehicles and calibrated axle anchors; full-upgrade portraits are concept-only, modular gameplay upgrades depend on car geometry and levels. New camp panorama is 2172×724; other 11 backgrounds remain interim, no claim of HD completion. Fleet art is distributed separately, no server changes. Tests pending.

## 2026-12-06 — v0.7.1-alpha

Prepared twelve distinct stage background files; four authored wide images and eight low-resolution concept-art crops. Rejected generated UI collages as full game scenes; clean scene crop placeholders only. Corrected panorama aspect ratios, added pack status and secure installer. v0.7.0 CI and prerelease succeeded; v0.7.1 checks pending. Binary package separately distributed. No server changes.

## 2026-12-06 — v0.7.0-alpha

Implemented contiguous 12-route world map (71.5 km), gap collision removal and approach ramps, sand/oil grip, six vehicle profiles and purchase UI, ten upgrade levels, tougher difficulty, stars and stage-specific time budgets. Long maps stream nearby physics bodies. Art loader supports dedicated world-v1 backgrounds; current vehicle additions are interim textured vectors, not final raster sprites. Cash/upgrades preserved; old campaign completion reset due to changed map geography. No server changes. CI and full playthrough pending.

## 2026-12-06 — v0.6.0-alpha

Expanded from one route to 12 authored terrain configurations and three difficulty settings. Hard is the default. Added encounter clusters, progression migration, stage records, unlocks and one-time difficulty-specific clear bonuses, plus campaign and physics regression tests. All routes reuse the existing art pack with tint differences rather than independent illustrations. Full campaign balance and completion testing pending; no server changes.

## 2026-12-06 — v0.5.0-alpha

Connected unused road assets to real physics objects, impact-based destructibility and pickup mechanics. Implemented an original seven-part SVG infected rig with motion-driven walk phase and attack poses; not a final high-resolution raster character. Added capped dust and debris, boost flame, bilingual run summary and regression tests. No additional binary pack or server config changes needed. CI and real-device visual acceptance pending.

## 2026-12-06 — v0.4.0-alpha

Generated and processed 17 original WebP texture files (car, modular upgrades, wheel, backgrounds and props). Garage composition preview checked visually. Connected raster renderer and workshop layout, added optional manifest-driven loading and verified one-time asset installer. The actual binary pack is separately delivered; source release does not contain it. E2E fixture checks the textured rendering path, not commercial art quality. No remote deployment; zombie sprite overhaul remains unfinished.

## 2026-12-06 — v0.3.0-alpha

User screenshot showed a gap between wheels and vehicle. Reworked axle rest lengths, triangulation, constraint stiffness and actual world-coordinate shock/axle rendering. Replaced chassis thrust with grounded wheel traction and torque (boost remains chassis thrust). Added failure monitor and integrity-based attacks, stylized red hit particles, persistent bilingual interface and regression tests. Visual quality remains an alpha; full physical realism and real-device verification are not yet demonstrated. Initial CI: 10/11 logic tests passed; suspension regression detected excessive extension. Added immutable local mounting coordinates and finite travel constraint; retry pending. Existing deployed v0.2 is not modified remotely.

## 2026-12-06 — v0.2.0-alpha

- Added original Web Audio synthesis, impact feedback and HUD speed.
- Infected now use impact-dependent health, cooldown and limited lifetime separated stylized sprite parts.
- Added Chromium browser smoke test and screenshots in CI, release gating, immutable server deployment script.
- Initial CI: 6 unit tests passed and Vite build succeeded. Playwright installation failed on Ubuntu 26.04; CI runner pinned to Ubuntu 24.04 for retry. Server SSH is not accessible from the current environment. No server changes have been made.
- Artwork is still engineering-stage vector art; no claim of commercial-quality visuals.

## 2026-12-06 — v0.1.0-alpha

- Initialized Vite modular game, Matter.js fixed-step physics, custom Canvas renderer.
- Added original vector logo, car and wheel; parallax, authored terrain and workshop.
- Added fuel, boost, automatic weapon, walking infected, physics fragments, upgrade purchases and local saves.
- Initial GitHub Actions build/test workflow completed successfully (run 47635068020).
- Configured version-driven GitHub prerelease workflow with build ZIP and SHA256 checksums.
- Deliberately kept scope to one vehicle and one route. Phaser/WebGL migration, production art, audio, full ragdoll and browser performance validation remain outstanding.
- Existing server deployment is unchanged.

First CI: 13 logic tests passed; fixed malformed workshop price markup identified by the production build. Added compatibility fallback for older browser AbortSignal implementations. Build and browser validation rerun.

Follow-up: first gravity-fall fixture failed; added a breakaway approach-end hinge (streamed with its deck) to stabilize the inclined plank before support failure. On failure the hinge is removed; both plank and support remain real dynamic bodies. Isolated the test from nearby infected and verified the fixture starts supported before checking actual fall. Revalidation pending.

First v0.14 simulation cleared 12/12, but regression tests found the first-stage barrel pair was skipped by exclusion zones. Advance chapter motifs only when accepted, add explicit barrel motifs in chapters two and three, reserve 400px for the hardest enemy offset, and retain a safe teaching barrel pair if none survives. Re-run all tests and route simulation.

Release remained blocked after tutorial barrel fix: nightmare supply count could exceed normal due to extra cache motifs, and some stage scores lost all recovery beats. Added whole-budget supply caps across difficulties, explicit empty recovery beat fallback, atomic beat replacement and regression checks across all twelve stages. Deployment script now fails promptly on 404, shows progress, bounds lock wait and retries only transient HTTP errors; installed server script requires manual update. Existing production version remains unaffected until verified release deployment.

Release blocked by the existing untouched-ramp stability fixture: a transient steep angle during constraint settling could release the hinge before the vehicle approached. Restrict angle-triggered release to an approached ramp under throttle and sample pre-/post-solver angles. Support loss remains independent of throttle. Keep both gravity-fall and near-vertical approached-ramp regression tests. Initial 12-stage simulation passed; revised build and route acceptance pending.

### Release pipeline efficiency

The v0.14.1 release repeated Chromium installation despite successful CI. The release workflow now consumes the successful main-push CI artifact by verified run ID and exact tested commit SHA. Manual dispatch accepts a successful CI run ID. No second npm install, build, browser download or test pass. Preserves SHA256 and immutable tags; separate full-route workflow remains unchanged. New workflow is pending CI validation; previously running release left intact.


## 2026-12-11 — v0.15 development / progression audit baseline

Added shared live/headless run settlement and regression coverage, plus a separate three-difficulty fresh-save campaign audit. First run uses the untouched hatchback and 120 cash; subsequent runs use a deterministic, explicitly non-optimal purchase heuristic, real earned rewards and fixed-step physics. Stops after 12 attempts per stage or 72 total; records purchase, progress, fuel, failure, nearby obstacles and vehicle configuration. A failed audit is diagnostic, not proof that human completion is impossible. No physics, economy coefficients, save schema, release version, or production deployment changed. Balance changes require actual audit reports; human playtesting remains necessary.
