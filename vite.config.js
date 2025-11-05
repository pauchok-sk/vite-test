import { resolve } from 'path';
import { defineConfig } from "vite";
import handlebars from 'vite-plugin-handlebars';
import noAttrScripts from './plugins/noAttrScripts';

export default defineConfig({
  build: {
    minify: false,
  },
  plugins: [
    handlebars({
      partialDirectory: resolve(__dirname, "components"),
    }),
    // noAttrScripts()
  ],
});
