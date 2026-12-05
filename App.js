import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import { MoviesProvider } from './src/context/MoviesContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <MoviesProvider>
          <StatusBar style="light" />
          <AppNavigator />
        </MoviesProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
