import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useCart } from '../../CartContext';

const PRODUCTS = [
  { 
    id: '1', 
    name: 'Premium Headphones', 
    price: 99, 
    category: 'Electronics', 
    details: 'Noise-cancelling, 30-hour battery, wireless Bluetooth 5.0.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500' 
  },
  { 
    id: '2', 
    name: 'Cool T-Shirt', 
    price: 25, 
    category: 'Fashion', 
    details: '100% Organic cotton, breathable fabric, available in all sizes.',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500' 
  },
  { 
    id: '3', 
    name: 'Smart Watch X', 
    price: 149, 
    category: 'Electronics', 
    details: 'Waterproof, heart-rate monitor, GPS tracking, 7-day battery life.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500' 
  },
  { 
    id: '4', 
    name: 'Leather Wallet', 
    price: 35, 
    category: 'Fashion', 
    details: 'Genuine leather, RFID blocking, 8 card slots, slim design.',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=500' 
  },
  { 
    id: '5', 
    name: 'Gaming Mouse', 
    price: 55, 
    category: 'Electronics', 
    details: '16000 DPI sensor, RGB lighting, 6 programmable buttons.',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500' 
  },
  { 
    id: '6', 
    name: 'Bluetooth Speaker', 
    price: 79, 
    category: 'Electronics', 
    details: 'Deep bass, IPX7 waterproof, 360-degree surround sound.',
    image: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?w=500' 
  },
  { 
    id: '7', 
    name: 'Mechanical Keyboard', 
    price: 120, 
    category: 'Electronics', 
    details: 'Blue switches, tactile feedback, backlit keys, aluminum frame.',
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500' 
  },
  { 
    id: '8', 
    name: 'Sunglasses', 
    price: 45, 
    category: 'Fashion', 
    details: 'Polarized lenses, UV400 protection, lightweight frame.',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500' 
  },
 {
  id: '10',
  name: 'Modern Table Lamp',
  price: 35,
  category: 'Home',
  details: 'Minimalist LED desk lamp with adjustable brightness.',
  image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500'
},
  { 
    id: '11', 
    name: 'Makeup Kit', 
    price: 40, 
    category: 'Beauty', 
    details: 'Complete professional set with eyeshadows, blush, and lipstick.',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500' 
  }
];

export default function ExploreScreen() {
  const { search, category } = useLocalSearchParams();
  const { addToCart } = useCart();

  const filteredData = PRODUCTS.filter(item => {
    // 1. Clean the search term
    const s = search ? search.toString().toLowerCase().replace(/[\s-]/g, '').trim() : '';
    const c = category ? category.toString().toLowerCase().trim() : '';
    
    // 2. Clean the product name
    const productName = item.name.toLowerCase().replace(/[\s-]/g, '');

    if (s) {
      // FUZZY LOGIC: If search is "blutooth", we check the first few letters
      const isMispelledBluetooth = s.includes('blut') || s.includes('blue');
      const isMispelledTshirt = s.includes('tsh') || s.includes('shirt');

      if (isMispelledBluetooth && productName.includes('blue')) return true;
      if (isMispelledTshirt && productName.includes('shirt')) return true;

      // Regular check for everything else
      return productName.includes(s) || item.category.toLowerCase().includes(s);
    }
    
    if (c) return item.category.toLowerCase() === c;
    
    return true;
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Explore Products</Text>
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.img} 
            resizeMode="cover" />
            <View style={{ flex: 1, marginLeft: 15 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.detailsText}>{item.details}</Text>
              <Text style={styles.price}>${item.price.toFixed(2)}</Text>
              <TouchableOpacity style={styles.btn} onPress={() => addToCart(item)}>
                <Text style={{ color: '#fff', fontWeight: 'bold' }}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={<Text style={{textAlign: 'center', marginTop: 20}}>No results found.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 60, paddingHorizontal: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { flexDirection: 'row', marginBottom: 20, padding: 15, backgroundColor: '#fff', borderRadius: 12, elevation: 3, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5 },
  img: { width: 100, height: 100, borderRadius: 10,backgroundColor:'#f0f0f0' },
  name: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  detailsText: { fontSize: 12, color: '#777', marginVertical: 4 }, // THIS SHOWS THE DETAILS
  price: { color: '#FF4747', fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  btn: { backgroundColor: '#000', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 6, alignItems: 'center', width: 110 }
});