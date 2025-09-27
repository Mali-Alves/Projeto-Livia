/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_KEY: string;
  // outras variáveis que você quiser usar
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
