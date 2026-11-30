import { defineConfig, loadEnv } from '@rsbuild/core';
import { pluginVue } from '@rsbuild/plugin-vue';
import { pluginTailwindcss } from '@rsbuild/plugin-tailwindcss';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';
import moduleFederationConfig from './module-federation.config';

loadEnv()

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  server: {
    port: 9_000,
  },
  output: {
    assetPrefix: 'auto',
  },
  plugins: [
    pluginVue(),
    pluginTailwindcss(),
    pluginModuleFederation(moduleFederationConfig),
  ],
});
