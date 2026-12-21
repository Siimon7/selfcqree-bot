# FOMO Freddy pilot (3D, low-poly "blocky" look)
- Style kit: `kit_head.html` = the STYLE KIT part of `skills/roblox/template.html` from
  https://github.com/artemnovitckii/claude-animation-skills (MIT, see LICENSE-kit). Unchanged.
- Scene: `scene_pilot.js` (our own: the trading room, the monitor with a live chart, the BUY button, the gang).
- Render: three.js r169 in headless Chromium (SwiftShader), our own frame capture instead of HyperFrames:
  build `index.html` = kit_head.html + scene, put three.js (vendor/three/three.module.js + addons RoomEnvironment,
  RoundedBoxGeometry, BufferGeometryUtils) and the kit fonts next to it, then
  `node render3d.js <dir> <seconds> out.mp4 [--audio mix.wav]`  or  `--snap 1,2.5` for stills.
  Speed ~0.8 frames/s on this machine (12 s = ~8 min, 50 s = ~30 min).
- Voice: Speko, Google TTS voice "Puck", deadpan comedy narrator; captions timed to its word timestamps.

- Looks: `kit_head.html` = A (Roblox, original kit), `kit_facet.html` = B (faceted: hard edges, flat shading, nose),
  `kit_square.html` = C (B + square heads with a flat face and small eyes, closest to the semigenius look).
