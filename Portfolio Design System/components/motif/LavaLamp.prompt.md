**LavaLamp** — the signature trippy backdrop: slow-drifting, blurred metaballs in the brand palette with a hue-rotate shimmer and optional grain. Decorative only; fill a positioned container and lay content on a `GlassPanel` above it.

```jsx
<div style={{ position: 'relative', minHeight: 360 }}>
  <LavaLamp />
  <GlassPanel style={{ position: 'relative', margin: 40 }}>…content…</GlassPanel>
</div>
```

Props: `intensity`, `blur`, `speed`, `grain`. Honors `prefers-reduced-motion`.
