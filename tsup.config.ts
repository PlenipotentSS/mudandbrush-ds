import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  treeshake: true,
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  // Emits dist/index.css from the CSS imported by src/index.ts.
  injectStyle: false,
  // Copies the woff2 files referenced by fonts.css into dist/ and rewrites
  // their url()s to the emitted names.
  loader: { '.woff2': 'file' },
})
