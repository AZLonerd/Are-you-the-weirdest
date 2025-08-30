import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    server: {
        proxy: {
            // forward all /question requests to your backend
            '/question': 'http://localhost:3000'
        }
    }
});