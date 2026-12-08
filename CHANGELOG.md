# Changelog

## 0.14.1-alpha — screenshot-driven road and ramp fixes

- Break away a steep ramp hinge even without support displacement. Apply rapid contact wear to a vertical plank during low-speed throttle, including intermittent loss of wheel contact. Expand contact bounds to the physical prop extents.
- Replace discontinuous cropped asphalt tiles with a continuous terrain-aligned road strip and deterministic soil detailing. Clip and remap fixed wreck pile art to the actual terrain contour instead of drawing two flat rectangles. Add a crisp procedural middle-distance building layer for industrial/urban/coastal stages.
- Add vertical hinge and shared-edge regression tests. No new art pack; installed-source background softness is not removed, only supplemented. Real screenshot acceptance pending.

## 0.14.0-alpha — authored campaign encounters

- Replace random primary-road spawning in the twelve canonical stages with 48 chapter-specific encounter scores and thirteen authored motifs. Include spaced infected groups, convoy debris, explosive pockets, recovery intervals and supply caches.
- Compile safe spawn positions outside bridge approaches, fixed wreck hills and dynamic assembly zones. Preserve legacy generator for synthetic/custom stage fixtures; keep dual-level encounters intact. Difficulty changes motif cadence and infected count.
- Display encounter labels in driving HUD and report authored encounter counts in full-route simulations. New deterministic layout and real-world spawn integration tests.

## 0.13.0-alpha — dual-level viaducts

- Extend one crossing in stages 7–12 into a long upper deck with an independent lower service road; intact, initially broken and locally fragile variants.
- Add distinct upper/lower enemies, physical props and pickups, lane-aware deck collision masks, proximity-aware targeting, railings and non-colliding visual supports. HUD identifies active route and route simulations report frames on each level.
- Existing short bridges retained. Added geometry and two-level physics fixture. Full campaign and installed-art visual acceptance pending.

## 0.12.0-alpha — physical obstacle assemblies

- Introduce deterministic, terrain-checked ramp, stacked crate and stacked wreck encounter layouts. Plank, supports and stacked vehicles are individually simulated Matter bodies; collapse follows physical support loss, with sound/feedback and ordinary collision/blast damage.
- Reserve encounter zones from random prop generation; wheels use plank slope when in contact. Remove far-side hanging deck in initially broken bridge gaps to keep the lower road open.
- Add actual support displacement/fall fixture, layout checks and full-route collapse diagnostics. Original fixed wreck hills remain. No new asset pack required.

## 0.11.0-alpha — driving presentation

- Replace upper-left dashboard with bottom-center three analog dials, small top ammunition/kill counter, top route line with current/best markers, and compact pause/version controls. Keep bilingual labels and touch controls.
- Introduce display-only velocity look-ahead and smoothed vertical camera follow; translate the entire foreground together and keep full background coverage during vertical motion. Extend terrain fill below viewport. Existing physics and save format unchanged.
- Add camera and gauge tests and browser HUD geometry screenshot. Real installed artwork acceptance pending.

## 0.10.4-alpha — 2026-12-08

- Rebuild audio with three-oscillator vehicle-specific engine, speed/load-dependent wind and tire layers, twelve themed ambient noise profiles and continuous jet layer. Add boost transition, gear, landing, skid, infected proximity, bridge warning/fall, ignition, ammunition and fuel alerts, and result cues.
- Reuse one noise buffer, cap simultaneous one-shot voices, apply master compression, persist mute and fade driving layers during pause/menu. No external recordings, no server changes, no gameplay changes. Listening acceptance pending.

## 0.10.3-alpha — 2026-12-07

- Constrain suspension travel in chassis-local coordinates, correct severe terrain penetration without horizontal teleport, and add a visible driving build stamp.
- Reduce accidental overlapping obstacles, allow sustained pushing to wear movable breakables, and add grounded low-speed hill assistance. Retain immovable concrete and legitimate failure conditions.
- Previous v0.10.2 route run cleared 10/12; stage 9 stuck at 7095m, stage 11 at 3653m. New simulation and all-vehicle axle regression pending.

## 0.10.2-alpha — 2026-12-07

- Fill the driving backdrop to screen height; shrink and ground illustrated facades, remove invisible overhead collisions from decorative structures, align camera shake, separate road skin from terrain fill.
- Explosive barrels: collision and automatic gun targeting, chained detonation, range-falloff damage, smoke/flash/scorch/sound and bounded particles. New hazard pockets outside jump and pile zones.
- Reduce heavy obstacle mass/height, separate clusters, improve grounded low-speed traction and make upper bridge decks passable from below. Expand all-route failure diagnostics. v0.10.1 test cleared 6/12, failed 7–12 due to stuck; v0.10.2 retest pending. Existing sprites retained; no new art download required.

## 0.10.1-alpha — 2026-12-07

- Optional SiegePack-v1, 44 cropped HD images; 3 distinct equipment tiers and new building, wreck and bridge imagery. Garage previews show next upgrade tier; existing calibrated body mounts retained.
- Physical upper decks with warning and falling segments, alternate initially broken gaps, continuous lower bypass and climbable wreck piles. Released deck fragments become sensors to avoid trapping the car; no free-form rigid-body wreck stacking yet.
- Add all-stage fixed-step maximum-build normal-mode playthrough workflow. It reports actual failures and is not a claim of all-stage clearance. Full art installed browser acceptance pending.

## 0.10.0-alpha — 2026-12-07

- Mass-scaled propulsion with level-specific reserve and target speed, forward force applied to the full suspended vehicle, no direct velocity teleport. Boost indicators, longer exhaust, sound and speed streaks.
- 48 authored route sections across twelve stages; themed building passages with overhead-only collision and minimum 201 px clearance, independent obstacle clusters, wrecks, cargo, fences, pipes and rubble. Keep approach and landing zones free of new clusters.
- Reuse existing raster assets plus intermediate structural compositions; full bespoke section art, collapsible bridges, alternate routes and all-stage playthrough acceptance remain pending.

## 0.9.1-alpha — 2026-12-07

- Replace the schematic campaign presentation with an optional original cinematic wasteland panorama, calibrated stage nodes and curved dynamic route segments.
- Rebuild campaign layout with actual difficulty, cash, lock state, stars, distance records and first-clear bonus; preserve direct node selection, bilingual controls and existing save data.
- Preserve the original image aspect ratio and use an explicit fallback/status if the separate image pack is absent. No driving physics changes. Browser and production visual acceptance pending.

## 0.9.0-alpha — 2026-12-06

- Add optional 12-texture character pack with four infected appearances, idle/action poses, and a four-pose survivor driver.
- Bind infected art to existing facing, gait, attack and heavy classification; preserve enemy physics and difficulty.
- Clip driver to six calibrated cabin polygons and switch poses using throttle, brake, boost and impact state. Preserve old art fallback and save data.
- Character sheets are two-pose approximations, not full frame-by-frame animation. Separate binary pack; production visual acceptance pending.

## 0.8.2-alpha — 2026-12-06

- Align wheel bottoms to the workshop platform baseline at y=535 for every vehicle preview, including larger tires and trucks; preserve calibrated attachments from v0.8.1.

## 0.8.1-alpha — 2026-12-06

- Fix floating attachments: use measured vehicle-body mounting coordinates and sprite contact anchors rather than bounding-box top/width offsets.
- Add six distinct engine, fuel, tire, nitro, gun and armor textures per vehicle family (36 total), matching shop icons and in-run rendering. Remove placeholder rectangle engine on HD bodies.
- Use corrected mount points even with the old parts pack. New pack is optional and independently distributed. Level sizes vary; not 360 unique level textures.
- Add anchor invariant and shop switching tests. All six level 3/10 compositions inspected offline; actual browser rendering with real assets and deployment pending.

## 0.8.0-alpha — 2026-12-06

- Removed chapter restrictions from vehicle purchases, isolated each vehicle's upgrades and retained previous owned cars/cash/stages.
- Added live analog speed and fuel instrument cluster, reserve alert, digital readings and auxiliary indicators.
- Optional FleetPack-v2 adds six independent raster body textures with measured axle anchors and vehicle-dependent layered upgrades, six maximum-build concept previews and one native-resolution camp panorama. Reduced background enlargement; remaining stage art still requires HD replacement.
- Added ownership, save migration, dial and anchor tests; actual art and real-device rendering acceptance pending.

## 0.7.1-alpha — 2026-12-06

- Preserve panoramic art aspect ratios in scrolling backgrounds and display world pack installation status.
- Add manifest validation and a checksum-verified installer for twelve separately distributed stage images (four panoramas, eight interim concept crops).
- Full-resolution late-stage art and on-device visual verification remain pending.

## 0.7.0-alpha — 2026-12-06

- Reworked the 12-stage campaign into one 71.5 km inland-to-coast route with a connected map, longer runs, rougher terrain and real collision gaps with approach ramps.
- Six purchasable vehicles with distinct geometry and performance; six shared upgrade tracks now have 10 levels. Added stars and stronger difficulty modifiers, sand/oil traction effects and simulation streaming.
- Added per-stage background asset loader and interim vector vehicle art. Dedicated illustrated stage backgrounds are not yet bundled. Prior campaign unlocks reset because route geography changed; money and upgrades are preserved.
- Tests pending; full campaign completion, bridge tuning and production visual acceptance not yet established.

## 0.6.0-alpha — 2026-12-06

- Twelve campaign routes with authored terrain profiles, distinct lengths, enemy density, obstacle distribution, supplies and tint.
- Normal, Hard (default), Nightmare change enemy density/health, fuel use, attacks, supply spacing and salvage; three dense encounter zones per stage.
- Persistent sequential unlocks, per-stage distance records and first-clear bonus per difficulty. Existing garage saves migrate.
- Bilingual campaign map, difficulty selector, stage HUD and completion flow. Reuses existing art pack; unique environment artwork and full clearability playtest remain pending.

## 0.5.0-alpha — 2026-12-06

- Added seven-part original textured SVG infected rig with displacement-driven gait, layered limbs and attack poses. Raster infected art remains pending.
- Activated barrel, crate, barricade and concrete collision bodies with different mass and break resistance, debris and obstacle salvage.
- Added finite fuel/ammo pickups, decorative road signs, tire dust and active booster flame, using installed v1 art pack without extra uploads.
- Added bilingual salvage breakdown and tests for prop types, gait, pickups and effect limits. CI pending.

## 0.4.0-alpha — 2026-12-06

- Added optional raster texture renderer for a high-detail layered car, independent wheels and upgrade sprites, painted workshop, wasteland backdrop, clipped asphalt terrain and supply crates.
- Reworked workshop upgrade strip and asset-aware menu; retained previous simulation and bilingual UI.
- Added shared version-independent asset-pack installation, integrity validation, fallback and regression tests.
- Raster art is distributed separately due to binary transfer constraints; zombie art is unchanged and production visual tests are pending.

## 0.3.0-alpha — 2026-12-06

- Reworked axle constraint geometry and suspension rendering from actual rigid-body coordinates; drive force applied at grounded wheels, not directly to chassis.
- Added loss reasons: depleted fuel and boost after coasting, immobilization, infected overrun, rollover, wreck, timeout and manual exit.
- Added infected close-range attacks, vehicle integrity, warnings and stylized red impact particles and ground marks.
- Added persistent Chinese/English switch covering menu, garage, HUD, pause, results and controls.
- Added suspension, failure-state and language regression tests. CI pending.

## 0.2.0-alpha — 2026-12-06

- Added synthesized engine, gun, impact and purchase sounds; sound toggle.
- Added hit cooldown, health, differentiated walking speed, corpse expiration and stylized independent body parts on strong impacts.
- Added camera shake, external fuel tank visual, speed HUD and Chromium smoke test.
- Added versioned, checksum-verified server deployment and rollback script.
- Commercial art and human playtesting remain unfinished.

## 0.1.0-alpha — 2026-12-06

Initial playable engineering slice: workshop, driving, articulated enemies, salvage progression, original SVG vehicle and logo, build/test configuration. Not a commercial-quality release. CI and browser playtesting pending.
