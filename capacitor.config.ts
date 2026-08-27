import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.whetstone.app',
  appName: 'Whetstone',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    // In production builds, all assets are bundled locally — no external server needed.
    // For dev, you can temporarily set url to your local dev server:
    // url: 'http://10.0.2.2:4321'  // Android emulator → host machine
  },
  android: {
    buildOptions: {
      keystorePath: undefined,
      keystoreAlias: undefined,
    },
  },
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      androidScaleType: 'CENTER_CROP',
      backgroundColor: '#3B82F6',
    },
  },
};

export default config;
