# 3D Models

Place your premium smartphone GLB model here as `phone.glb`.

The `Phone` component in `src/components/3d/Phone.tsx` will automatically detect this file and load it. If the file is missing, a production-quality procedural phone will be rendered as a fallback.

For the exploded-view and component-highlight animations to work with a custom GLB, the model should contain named parts matching the component IDs in `src/lib/phoneConfig.ts`:

- `display`
- `battery`
- `frame`
- `camera`
- `logicBoard`
- `speakers`
- `chargingCoil`

If your model does not include these names, only the fallback procedural phone will support the full scroll-driven animation sequence.