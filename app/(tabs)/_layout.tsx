import { Ionicons } from '@expo/vector-icons';
import { Tabs, useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { useCart } from '../../CartContext';

export default function TabLayout() {
  const { isLoggedIn } = useCart();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    // 1. Log to terminal so we can see it working
    console.log("LOGIN CHECK - Status is:", isLoggedIn);

    if (isLoggedIn === false) {
      // 2. We use a 500ms delay. This prevents the "Attempted to navigate before mounting" error.
      const timer = setTimeout(() => {
        console.log("🚀 Redirecting to login safely...");
        router.replace('/(tabs)/auth');
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [isLoggedIn]);

  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#FF4747', headerShown: false }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => <Ionicons name="search" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Cart',
          tabBarIcon: ({ color }) => <Ionicons name="cart" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: 'Orders',
          tabBarIcon: ({ color }) => <Ionicons name="list" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="auth"
        options={{
          title: 'Login',
          // If logged in, hide this tab entirely
          href: isLoggedIn ? null : '/auth',
          tabBarIcon: ({ color }) => <Ionicons name="person" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}