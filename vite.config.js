import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()
    ,tailwindcss()
  ],
  server: {
    host: true,  // <-- this allows access from your phone
    port: 5174,  // optional, default is 5173
  },
})
