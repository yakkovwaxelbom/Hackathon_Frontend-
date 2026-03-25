import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path' // תצטרך לייבא את path

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // זה מכריח את כל הספריות להשתמש בעותק של React שנמצא בתיקייה הראשית
      react: path.resolve('./node_modules/react'),
    },
  },
})