// App Configuration
// You can modify these settings to change the behavior of your mobile app

export interface AppConfig {
  baseUrl: string;
  appName: string;
  version: string;
  enableDebugMode: boolean;
  userAgent: string;
  webViewSettings: {
    javaScriptEnabled: boolean;
    domStorageEnabled: boolean;
    scalesPageToFit: boolean;
    allowsInlineMediaPlayback: boolean;
    mediaPlaybackRequiresUserAction: boolean;
    mixedContentMode: 'compatibility' | 'never' | 'always';
  };
}

// Default configuration
const defaultConfig: AppConfig = {
  baseUrl: 'http://172.17.43.122:3000',
  appName: 'RTRWH Mobile',
  version: '1.0.0',
  enableDebugMode: __DEV__,
  userAgent: 'Mozilla/5.0 (Linux; Android 10; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.120 Mobile Safari/537.36',
  webViewSettings: {
    javaScriptEnabled: true,
    domStorageEnabled: true,
    scalesPageToFit: true,
    allowsInlineMediaPlayback: true,
    mediaPlaybackRequiresUserAction: false,
    mixedContentMode: 'compatibility',
  },
};

// Environment-specific configurations
const configs: Record<string, Partial<AppConfig>> = {
  development: {
    baseUrl: 'http://172.17.43.122:3000',
    enableDebugMode: true,
  },
  staging: {
    baseUrl: 'https://staging.yourdomain.com',
    enableDebugMode: true,
  },
  production: {
    baseUrl: 'https://yourdomain.com',
    enableDebugMode: false,
  },
};

// Get current environment (you can set this via environment variables)
const getCurrentEnvironment = (): string => {
  // Check for environment variable first
  if (process.env.EXPO_PUBLIC_ENVIRONMENT) {
    return process.env.EXPO_PUBLIC_ENVIRONMENT;
  }
  
  // Default to development for local development
  return 'development';
};

// Merge configuration based on environment
const environment = getCurrentEnvironment();
const environmentConfig = configs[environment] || {};

export const appConfig: AppConfig = {
  ...defaultConfig,
  ...environmentConfig,
};

// Helper function to get the base URL
export const getBaseUrl = (): string => {
  return appConfig.baseUrl;
};

// Helper function to check if debug mode is enabled
export const isDebugMode = (): boolean => {
  return appConfig.enableDebugMode;
};
