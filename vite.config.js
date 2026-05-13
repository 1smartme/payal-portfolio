import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
  build: {
    // Raise the inline-asset threshold so small SVGs stay inlined
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        // Split vendor chunks so the main bundle stays lean
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom'))
            return 'react-vendor';
          if (id.includes('node_modules/framer-motion'))
            return 'motion-vendor';
          if (id.includes('node_modules/react-icons'))
            return 'icons-vendor';
        },
      },
    },
  },
})
