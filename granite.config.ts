import { defineConfig } from '@apps-in-toss/web-framework/config';

export default defineConfig({
  appName: 'reaction-test',
  web: {
    host: '0.0.0.0',
    port: 8081,
    commands: {
      dev: 'rsbuild dev',
      build: 'rsbuild build',
    },
  },
  permissions: [],
  outdir: 'dist',
  brand: {
    displayName: '번개손',
    icon: 'https://raw.githubusercontent.com/jino123413/app-logos/master/reaction-test.png',
    primaryColor: '#7C3AED',
    bridgeColorMode: 'basic',
  },
  webViewProps: {
    type: 'partner',
  },
});
