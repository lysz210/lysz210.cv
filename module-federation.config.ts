import { createModuleFederationConfig } from '@module-federation/rsbuild-plugin';

export default createModuleFederationConfig({
  name: 'lysz210_cv',
  exposes: {
    './DownloadPdfBtn': './src/components/DownloadPdfBtn.vue',
  },
  dts: {
    generateTypes: {
      compilerInstance: 'vue-tsc',
      abortOnError: false,
    },
  },
  shared: {
    vue: { singleton: true },
    'vue-i18n': { singleton: true }
  },
});
