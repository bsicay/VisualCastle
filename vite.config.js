import {
  vitePlugin as remix,
  cloudflareDevProxyVitePlugin as remixCloudflareDevProxy,
} from '@remix-run/dev';
import { defineConfig } from 'vite';
import jsconfigPaths from 'vite-jsconfig-paths';

const isDev = process.env.NODE_ENV !== 'production';

export default defineConfig({
  server: {
    port: 7777,
  },
  plugins: [isDev && remixCloudflareDevProxy(), remix(), jsconfigPaths()].filter(Boolean),
});
