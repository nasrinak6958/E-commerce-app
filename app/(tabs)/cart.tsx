import React from 'react';
import { Alert, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useCart } from '../../CartContext';

export default function CartScreen() {
  const { cart, removeFromCart, clearCart,addToOrders } = useCart();

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.cartItem}>
      {/* 🚀 ADDED THE IMAGE COMPONENT HERE */}
      <Image 
        key ={item.id}
        source={{ uri: item.image }} 
        style={{
          width: 80,
          height: 80,
          borderRadius: 10,
          marginRight: 15,
          backgroundColor: '#e1e1e1'
        }} 
      />
      
      <View style={styles.details}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>${item.price}</Text>
        <TouchableOpacity onPress={() => removeFromCart(item.id)}>
          <Text style={styles.removeText}>Remove</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Cart</Text>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.empty}>Your cart is empty!</Text>}
      />
      
      {cart.length > 0 && (
        <TouchableOpacity 
  style={styles.checkoutBtn} 
  onPress={() => {
    // 1. Move everything from cart to orders FIRST
    cart.forEach(item => addToOrders(item)); 
    
    // 2. Show the success message
    Alert.alert("Success", "Payment Successful! Your items are now in Order History.");
    
    // 3. ONLY THEN clear the cart
    clearCart();
  }}
>
  <Text style={styles.checkoutText}>Check out and pay</Text>
</TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, marginTop: 40 },
  cartItem: { flexDirection: 'row', marginBottom: 20, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#eee', paddingBottom: 10 },
  productImage: { width: 80, height: 80, borderRadius: 10, marginRight: 15 }, // 🚀 CRUCIAL DIMENSIONS
  details: { flex: 1 },
  name: { fontSize: 18, fontWeight: '600' },
  price: { fontSize: 16, color: '#888', marginVertical: 4 },
  removeText: { color: '#FF4747', fontWeight: 'bold' },
  empty: { textAlign: 'center', marginTop: 50, color: '#999' },
  checkoutBtn: { backgroundColor: '#FF4747', padding: 15, borderRadius: 10, alignItems: 'center' },
  checkoutText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});