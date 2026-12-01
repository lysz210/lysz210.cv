import { createModuleFederationConfig } from '@module-federation/rsbuild-plugin';

const { PUBLIC_PROFILE_REMOTE_URL } = import.meta.env;
export default createModuleFederationConfig({
  name: 'lysz210_cv',
  remotes: {
    profile: `lysz210_profile@${PUBLIC_PROFILE_REMOTE_URL}/mf-manifest.json`,
  },
  exposes: {
    './DownloadPdfBtn': './src/components/DownloadPdfBtn/index.vue',
    './Cv': './src/Cv.vue',
  },
  dts: {
    generateTypes: {
      compilerInstance: 'vue-tsc',
      abortOnError: false,
    },
  },
  shared: {
    vue: { singleton: true },
    'vue-i18n': { singleton: true },
  },
});
