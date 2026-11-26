import { createModuleFederationConfig } from '@module-federation/rsbuild-plugin';

export default createModuleFederationConfig({
  name: 'lysz210_cv',
  exposes: {
    './Button': './src/.local/stories/Button.vue',
  },
  dts: {
    generateTypes: {
      compilerInstance: 'vue-tsc',
      abortOnError: false,
    },
  },
  shared: {
    vue: { singleton: true },
  },
});
