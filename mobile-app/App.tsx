import React, { useState, useRef, useCallback } from 'react';
import { StyleSheet, View, BackHandler, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { WebView } from 'react-native-webview';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import LoadingSpinner from './components/LoadingSpinner';
import { appConfig } from './config/app.config';

// Configuration
const CONFIG = {
  BASE_URL: appConfig.baseUrl,
};

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [canGoBack, setCanGoBack] = useState(false);
  const webViewRef = useRef<WebView>(null);

  // Handle Android back button
  const onBackPress = useCallback(() => {
    if (canGoBack && webViewRef.current) {
      webViewRef.current.goBack();
      return true;
    }
    return false;
  }, [canGoBack]);

  React.useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    return () => subscription?.remove();
  }, [onBackPress]);

  const handleWebViewNavigationStateChange = (navState: any) => {
    setCanGoBack(navState.canGoBack);
  };

  const handleWebViewLoadStart = () => {
    setIsLoading(true);
  };

  const handleWebViewLoadEnd = () => {
    setIsLoading(false);
  };

  const handleWebViewError = (syntheticEvent: any) => {
    const { nativeEvent } = syntheticEvent;
    console.warn('WebView error: ', nativeEvent);
    Alert.alert(
      'Connection Error',
      'Unable to load the website. Please check your internet connection and try again.',
      [{ text: 'OK' }]
    );
    setIsLoading(false);
  };

  const handleWebViewHttpError = (syntheticEvent: any) => {
    const { nativeEvent } = syntheticEvent;
    console.warn('WebView HTTP error: ', nativeEvent);
    Alert.alert(
      'Server Error',
      'The server returned an error. Please try again later.',
      [{ text: 'OK' }]
    );
    setIsLoading(false);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar style="auto" />
        <View style={styles.webViewContainer}>
          <WebView
            ref={webViewRef}
            source={{ uri: CONFIG.BASE_URL }}
            style={styles.webView}
            onNavigationStateChange={handleWebViewNavigationStateChange}
            onLoadStart={handleWebViewLoadStart}
            onLoadEnd={handleWebViewLoadEnd}
            onError={handleWebViewError}
            onHttpError={handleWebViewHttpError}
            javaScriptEnabled={appConfig.webViewSettings.javaScriptEnabled}
            domStorageEnabled={appConfig.webViewSettings.domStorageEnabled}
            startInLoadingState={true}
            scalesPageToFit={appConfig.webViewSettings.scalesPageToFit}
            allowsInlineMediaPlayback={appConfig.webViewSettings.allowsInlineMediaPlayback}
            mediaPlaybackRequiresUserAction={appConfig.webViewSettings.mediaPlaybackRequiresUserAction}
            mixedContentMode={appConfig.webViewSettings.mixedContentMode}
            userAgent={appConfig.userAgent}
          />
          {isLoading && <LoadingSpinner />}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  webViewContainer: {
    flex: 1,
    position: 'relative',
  },
  webView: {
    flex: 1,
  },
});
