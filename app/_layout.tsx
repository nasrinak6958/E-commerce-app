import { StripeProvider } from '@stripe/stripe-react-native';
import { Stack } from 'expo-router';
import { CartProvider } from '../CartContext';

export default function RootLayout() {
  return (
    <StripeProvider publishableKey="pk_test_51BTj96AZ63g">
      <CartProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
        </Stack>
      </CartProvider>
    </StripeProvider>
  );
}