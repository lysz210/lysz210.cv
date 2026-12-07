import {
  createModuleFederationConfig,
  ModuleFederationOptions,
} from '@module-federation/rsbuild-plugin';

export default function createCvMfConfig({
  profileManifestUrl,
}: {
  profileManifestUrl: string;
}): ModuleFederationOptions {
  return createModuleFederationConfig({
    name: 'lysz210_cv',
    remotes: {
      profile: `lysz210_profile@${profileManifestUrl}`,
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
      consumeTypes: {
        deleteTypesFolder: true,
        maxRetries: 3,
        typesOnBuild: true,
      },
    },
    shared: [
      'cn',
      {
        vue: { singleton: true },
        'vue-i18n': { singleton: true },
      },
    ],
  });
}
