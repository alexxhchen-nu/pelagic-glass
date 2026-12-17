# Dots Engine Attribution & License

Files under `packages/dots-engine-core/vendor/` are adapted directly from
[Dots Engine](https://dotsengine.dev/) (`https://dotsengine.dev/r/dot-matrix.json`)
by Dobroslav Radosavljevič, excluding the React/`@ui-sdk` adapter files
(`dot-matrix.tsx`, `dot-matrix-primitive.ts`) and with `dot-matrix-bake-pool.ts`
configured to use `bakeIdle()` without Web Worker `import.meta.url` resolution
for single-file Obsidian and offline HTML bundling.

Dots Engine items are licensed under the **MIT License with the Commons Clause**:
free to use in free or paid applications, while the components/engine items
themselves may not be resold standalone. See https://dotsengine.dev/ for details.
