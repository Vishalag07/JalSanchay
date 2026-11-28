# Assets Directory

This directory contains the app icons and splash screens for your mobile application.

## Required Files

### App Icons
- `icon.png` - Main app icon (1024x1024px)
- `adaptive-icon.png` - Android adaptive icon (1024x1024px)
- `favicon.png` - Web favicon (32x32px)

### Splash Screen
- `splash.png` - Splash screen image (1242x2436px or similar aspect ratio)

## Creating Assets

### Using Expo CLI (Recommended)
```bash
npx expo install expo-splash-screen
npx expo install expo-app-icon
```

### Manual Creation
1. Create a 1024x1024px icon with your app logo
2. Save as `icon.png`
3. Create a 1024x1024px adaptive icon (Android)
4. Save as `adaptive-icon.png`
5. Create a splash screen image
6. Save as `splash.png`

## Online Tools
- [App Icon Generator](https://appicon.co/)
- [Splash Screen Generator](https://apetools.webprofusion.com/app/)

## Notes
- Icons should be PNG format
- Use high-resolution images for better quality
- Test on different devices to ensure proper scaling
