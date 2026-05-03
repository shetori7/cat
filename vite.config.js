import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages のリポジトリ名に合わせて base を変更してください
// 例: リポジトリ名が "cat" なら "/cat/"
export default defineConfig({
  plugins: [react()],
  base: '/cat/',
})
