import React from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

export default function App() {
  // Embedded fallback and remote server connection URL
  const devUrl = 'http://192.168.100.11:8443';

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
        <StatusBar style="dark" backgroundColor="#FFF3E8" />
        <View style={styles.webviewContainer}>
          <WebView
            source={{ uri: devUrl }}
            style={styles.webview}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            startInLoadingState={true}
            scalesPageToFit={true}
            bounces={false}
            overScrollMode="never"
            allowsBackForwardNavigationGestures={true}
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF3E8',
  },
  webviewContainer: {
    flex: 1,
    backgroundColor: '#FFF3E8',
  },
  webview: {
    flex: 1,
    backgroundColor: '#FFF3E8',
  },
});
