import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  target: "node22",
  platform: "node",
  clean: true,
  sourcemap: true,
  // Bundle the workspace packages; keep real npm dependencies external.
  noExternal: [/^@kreegreens\//],
});
