/// <reference types="@rsbuild/core/types" />

interface ImportMetaEnv {
  // define envs here for type support
  readonly PUBLIC_PROFILE_REMOTE_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}