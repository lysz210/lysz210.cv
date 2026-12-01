import { defineConfig, loadEnv } from '@rsbuild/core';
import { pluginVue } from '@rsbuild/plugin-vue';
import { pluginTailwindcss } from '@rsbuild/plugin-tailwindcss';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';
import moduleFederationConfig from './module-federation.config';

const { parsed } = loadEnv();

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  server: {
    port: Number(parsed.SERVER_PORT),
  },
  source: {
    entry: {
      main: './src/empty.ts',
    },
  },
  tools: {
    htmlPlugin: false,
  },
  output: {
    sourceMap: false,
    assetPrefix: 'auto',
  },
  plugins: [
    pluginVue(),
    pluginTailwindcss(),
    pluginModuleFederation(moduleFederationConfig),
  ],
});
