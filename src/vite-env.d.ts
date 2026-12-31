/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ROLE_FIT_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
