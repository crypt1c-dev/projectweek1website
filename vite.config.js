import { defineConfig } from 'vite'
import { resolve } from 'node:path'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        proj1: resolve(__dirname, 'pages/proj1.html'),
        proj2: resolve(__dirname, 'pages/proj2.html'),
        proj3fps: resolve(__dirname, 'pages/proj3fps.html'),
        proj4vid: resolve(__dirname, 'pages/proj4vid.html'),
        notFound: resolve(__dirname, 'pages/404.html'),
        game: resolve(__dirname, 'pages/game/game.html'),
      },
    },
  },
})