/// <reference types="vite/client" />

declare module 'virtual:ri-icons' {
  import type { IconifyJSON } from '@iconify/vue'
  const riIcons: IconifyJSON
  export default riIcons
}

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
