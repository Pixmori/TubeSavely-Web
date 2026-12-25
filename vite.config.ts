import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'

function riIconsPlugin(): Plugin {
  const virtualId = 'virtual:ri-icons'
  const resolvedId = '\0' + virtualId

  function collectUsedIcons(dir: string, out: Set<string>) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        collectUsedIcons(fullPath, out)
      } else if (/\.(vue|ts)$/.test(entry.name) && !/\.test\.ts$/.test(entry.name)) {
        const content = fs.readFileSync(fullPath, 'utf8')
        for (const match of content.matchAll(/\bri:([a-z0-9-]+)\b/g)) {
          out.add(match[1])
        }
      }
    }
  }

  const srcDir = path.resolve(import.meta.dirname, './src')
  let bundledIcons = new Set<string>()

  return {
    name: 'tubesavely-ri-icons',
    resolveId(id) {
      if (id === virtualId) return resolvedId
    },
    load(id) {
      if (id !== resolvedId) return
      const riPath = path.resolve(import.meta.dirname, './node_modules/@iconify-json/ri/icons.json')
      const riData = JSON.parse(fs.readFileSync(riPath, 'utf8')) as {
        prefix: string
        width?: number
        height?: number
        icons: Record<string, unknown>
      }
      const used = new Set<string>()
      collectUsedIcons(srcDir, used)
      bundledIcons = used

      const icons: Record<string, unknown> = {}
      for (const name of [...used].sort()) {
        if (riData.icons[name]) {
          icons[name] = riData.icons[name]
        }
      }
      return `export default ${JSON.stringify({
        prefix: riData.prefix,
        width: riData.width ?? 24,
        height: riData.height ?? 24,
        icons,
      })}`
    },
    handleHotUpdate({ file, server }) {
      const normalized = path.resolve(file)
      if (!normalized.startsWith(srcDir) || !/\.(vue|ts)$/.test(normalized) || /\.test\.ts$/.test(normalized)) {
        return
      }
      const content = fs.readFileSync(normalized, 'utf8')
      let hasNewIcon = false
      for (const match of content.matchAll(/\bri:([a-z0-9-]+)\b/g)) {
        if (!bundledIcons.has(match[1])) {
          hasNewIcon = true
          break
        }
      }
      if (!hasNewIcon) return
      const mod = server.moduleGraph.getModuleById(resolvedId)
      if (mod) {
        server.moduleGraph.invalidateModule(mod)
        return [mod]
      }
    },
  }
}

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
    riIconsPlugin(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src')
    }
  },
  optimizeDeps: {
    include: ['axios', 'mux.js']
  },
  server: {
    port: 5173,
    proxy: {
      '/api/v1': {
        target: 'https://api.tubesavely.com',
        changeOrigin: true,
        rewrite: (path) => path
      }
    }
  }
})
