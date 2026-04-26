import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'node:path';
// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        vue({
            template: {
                compilerOptions: {
                    // Swiper 提供 swiper-container / swiper-slide 自定义元素，需要 Vue 跳过解析
                    isCustomElement: function (tag) { return tag.startsWith('swiper-'); }
                }
            }
        })
    ],
    resolve: {
        alias: { '@': path.resolve(__dirname, 'src') }
    }
});
