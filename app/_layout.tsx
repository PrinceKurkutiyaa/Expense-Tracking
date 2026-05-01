import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { TransactionProvider } from './context/TransactionContext';
import { GestureHandlerRootView } from 'react-native-gesture-handler'; 

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}> 
      <TransactionProvider> 
        <StatusBar style="light" backgroundColor="#12121A" />
        <Stack 
          screenOptions={{ 
            headerShown: false,
            contentStyle: { backgroundColor: '#12121A' }
          }}
        >
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="transactions" options={{ headerShown: false, presentation: 'card' }} />
        </Stack>
        
      </TransactionProvider>
    </GestureHandlerRootView>
  );
}