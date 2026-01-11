import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // limitar el pre-bundling a la entrada principal para evitar que Vite escanee
  // recursivamente carpetas fuera del proyecto (ej. OneDrive, Downloads)
  optimizeDeps: {
    entries: ['index.html']
  },
  server: {
    watch: {
      // ignorar carpetas que suelen causar problemas con el file watcher
      ignored: [
        '**/node_modules/**',
        '**/.git/**',
        '**/AppData/**',
        '**/Downloads/**',
        '**/OneDrive/**',
        'C:/Users/**/AppData/**'
      ],
      // En entornos Windows con antivirus que interfieren, usar polling evita errores
      usePolling: true,
      interval: 1000
    }
  }
})
