# RTRWH Mobile App

A React Native mobile application built with Expo that wraps your web application in a WebView for cross-platform mobile access.

## Features

- 🌐 **WebView Integration**: Loads your web application inside a native mobile app
- 📱 **Cross-Platform**: Works on both Android and iOS
- 🔄 **Navigation Handling**: Android back button support
- ⚡ **Loading States**: Loading spinner while website loads
- ⚙️ **Configurable**: Easy URL configuration for different environments
- 📐 **Responsive**: Proper scaling on different device sizes

## Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (version 16 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/): `npm install -g @expo/cli`
- [Expo Go app](https://expo.dev/client) on your mobile device (for testing)

## Quick Start

### 1. Install Dependencies

```bash
cd mobile-app
npm install
```

### 2. Configure Your Web Application URL

#### Option A: Using Environment Variables (Recommended)

1. Copy the example environment file:
   ```bash
   cp env.example .env
   ```

2. Edit `.env` file and set your web application URL:
   ```env
   EXPO_PUBLIC_BASE_URL=http://localhost:3000
   EXPO_PUBLIC_ENVIRONMENT=development
   ```

#### Option B: Direct Configuration

Edit `config/app.config.ts` and modify the `baseUrl` in the configuration:

```typescript
const defaultConfig: AppConfig = {
  baseUrl: 'http://localhost:3000', // Change this to your web app URL
  // ... other config
};
```

### 3. Start the Development Server

```bash
npm start
```

This will start the Expo development server and show a QR code.

### 4. Run on Your Device

#### Using Expo Go (Easiest)

1. Install [Expo Go](https://expo.dev/client) on your mobile device
2. Scan the QR code displayed in your terminal with:
   - **Android**: Expo Go app
   - **iOS**: Camera app (will redirect to Expo Go)

#### Using Development Build

For a more production-like experience:

```bash
# For Android
npm run android

# For iOS (requires macOS)
npm run ios
```

## Configuration

### Environment-Specific URLs

The app supports different configurations for different environments:

```typescript
// In config/app.config.ts
const configs: Record<string, Partial<AppConfig>> = {
  development: {
    baseUrl: 'http://localhost:3000',
  },
  staging: {
    baseUrl: 'https://staging.yourdomain.com',
  },
  production: {
    baseUrl: 'https://yourdomain.com',
  },
};
```

### WebView Settings

You can customize WebView behavior in `config/app.config.ts`:

```typescript
webViewSettings: {
  javaScriptEnabled: true,
  domStorageEnabled: true,
  scalesPageToFit: true,
  allowsInlineMediaPlayback: true,
  mediaPlaybackRequiresUserAction: false,
  mixedContentMode: 'compatibility',
}
```

## Building for Production

### 1. Create a Production Build

```bash
# For Android
npx expo build:android

# For iOS
npx expo build:ios
```

### 2. Using EAS Build (Recommended)

1. Install EAS CLI:
   ```bash
   npm install -g eas-cli
   ```

2. Login to your Expo account:
   ```bash
   eas login
   ```

3. Configure the build:
   ```bash
   eas build:configure
   ```

4. Build for production:
   ```bash
   # Android
   eas build --platform android
   
   # iOS
   eas build --platform ios
   
   # Both platforms
   eas build --platform all
   ```

## Troubleshooting

### Common Issues

1. **WebView not loading**: Check if your web application is running and accessible
2. **CORS issues**: Ensure your web application allows requests from mobile devices
3. **Network connectivity**: Make sure your device and computer are on the same network for localhost testing

### Debug Mode

Enable debug mode in your configuration to see detailed logs:

```typescript
enableDebugMode: true
```

### Network Configuration

For localhost testing, ensure your mobile device can access your development server:

1. Find your computer's IP address
2. Update the base URL to use the IP address instead of localhost:
   ```env
   EXPO_PUBLIC_BASE_URL=http://192.168.1.100:3000
   ```

## Project Structure

```
mobile-app/
├── App.tsx                 # Main application component
├── components/
│   └── LoadingSpinner.tsx  # Loading spinner component
├── config/
│   └── app.config.ts       # Application configuration
├── assets/                 # App icons and splash screens
├── package.json           # Dependencies
├── app.json              # Expo configuration
└── README.md             # This file
```

## Customization

### Adding Custom Headers

You can add custom headers to WebView requests by modifying the `source` prop in `App.tsx`:

```typescript
source={{ 
  uri: CONFIG.BASE_URL,
  headers: {
    'Custom-Header': 'value'
  }
}}
```

### Custom Loading Screen

Modify `components/LoadingSpinner.tsx` to customize the loading experience.

### Navigation Handling

The app automatically handles Android back button navigation. For more complex navigation, you can extend the `handleWebViewNavigationStateChange` function.

## Support

For issues and questions:

1. Check the [Expo documentation](https://docs.expo.dev/)
2. Review the [React Native WebView documentation](https://github.com/react-native-webview/react-native-webview)
3. Ensure your web application is mobile-friendly and responsive

## License

This project is part of the RTRWH application suite.
