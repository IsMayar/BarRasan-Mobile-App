import 'dotenv/config';

export default {
  expo: {
    name: 'KarwanHub',
    slug: 'karwanhub-mobile',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'light',
    splash: {
      image: './assets/icon.png',
      resizeMode: 'contain',
      backgroundColor: '#F8FAFC'
    },
    assetBundlePatterns: ['**/*'],
    ios: { supportsTablet: true },
    android: {
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#F8FAFC'
      },
      package: 'com.karwanhub.mobile'
    },
    web: { favicon: './assets/icon.png' },
    extra: {
      apiUrl: 'https://api.karwanhub.af',
      appEnv: 'local'
    }
  }
};
