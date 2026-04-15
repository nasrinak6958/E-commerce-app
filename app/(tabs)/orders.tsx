import React from 'react';
import { Alert, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useCart } from '../../CartContext';

export default function OrdersScreen() {
  const { orders } = useCart();

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.orderCard}>
      {/* 📸 Shows the image of what you actually bought */}
      <Image source={{ uri: item.image }} style={styles.orderImage} />
      
      <View style={styles.orderInfo}>
        <Text style={styles.orderName}>{item.name}</Text>
        <Text style={styles.orderId}>Order ID: #{item.id}</Text>
        <Text style={styles.orderPrice}>Total: ${item.price}</Text>
      </View>

      <TouchableOpacity style={styles.trackBtn}
        onPress={() => Alert.alert(
          "Order Tracking",
          `Your ${item.name} is on the way!
          It will arive in 2-3 business days.`
        )}
          >
        <Text style={styles.trackText}>Track</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Order History</Text>
      <FlatList
        data={orders}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.empty}>No orders yet.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, marginTop: 40 },
  orderCard: { 
    flexDirection: 'row', 
    backgroundColor: '#f9f9f9', 
    padding: 15, 
    borderRadius: 12, 
    marginBottom: 15, 
    alignItems: 'center',
    elevation: 2 // Shadow for Android
  },
  orderImage: { width: 60, height: 60, borderRadius: 8, marginRight: 15 },
  orderInfo: { flex: 1 },
  orderName: { fontSize: 16, fontWeight: 'bold' },
  orderId: { fontSize: 12, color: '#888' },
  orderPrice: { fontSize: 14, color: '#444', marginTop: 4 },
  trackBtn: { backgroundColor: '#007AFF', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 8 },
  trackText: { color: '#fff', fontWeight: 'bold' },
  empty: { textAlign: 'center', marginTop: 50, color: '#999' }
});