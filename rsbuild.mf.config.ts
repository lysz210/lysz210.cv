import { defineConfig } from '@rsbuild/core';
import { pluginVue } from '@rsbuild/plugin-vue';
import { pluginTailwindcss } from '@rsbuild/plugin-tailwindcss';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';
import createCvMfConfig from './module-federation.config';

const SERVER_PORT = process.env.SERVER_PORT || '9000';

const MF_PROFILE_REMOTE_URL =
  process.env.MF_PROFILE_REMOTE_URL ||
  (() => {
    throw new Error(
      'Missing required environment variable: MF_PROFILE_REMOTE_URL',
    );
  })();

console.log(MF_PROFILE_REMOTE_URL);

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  server: {
    port: Number(SERVER_PORT),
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
    pluginModuleFederation(
      createCvMfConfig({
        profileManifestUrl: `${MF_PROFILE_REMOTE_URL}/mf-manifest.json`,
      }),
    ),
  ],
});
