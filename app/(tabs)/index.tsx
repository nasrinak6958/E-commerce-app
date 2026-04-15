import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useCart } from '../../CartContext'; // Fixed the 'x' in Context

export default function HomeScreen() {
  const router = useRouter();
  const { addToCart } = useCart(); 
  const [searchText, setSearchText] = useState('');

  const categories = [
    { name: 'Electronics', icon: '💻' },
    { name: 'Fashion', icon: '👕' },
    { name: 'Home', icon: '🏠' },
    { name: 'Beauty', icon: '💄' }
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>TruyOn Store</Text>
      </View>

      <View style={styles.searchBox}>
        <TextInput 
          placeholder="Search for products..." 
          style={styles.searchInput}
          value={searchText}
          onChangeText={setSearchText}
          onSubmitEditing={() => {
            if (searchText.trim()) {
              router.push({ pathname: '/explore', params: { search: searchText.trim() } });
            }
          }}
          returnKeyType="search"
        />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
        {categories.map((cat, i) => (
          <TouchableOpacity 
            key={i} 
            style={styles.catItem}
            onPress={() => router.push({ pathname: '/explore', params: { category: cat.name } })}
          >
            <View style={styles.catIcon}><Text style={{fontSize: 24}}>{cat.icon}</Text></View>
            <Text style={styles.catText}>{cat.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>50% OFF SUMMER SALE!</Text>
        <TouchableOpacity style={styles.shopNowBtn} onPress={() => router.push('/explore')}>
          <Text style={styles.shopNowText}>Shop Now</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Deal of the Day</Text>
      
      {/* FIXED: The clickable Deal Card */}
      <TouchableOpacity 
        activeOpacity={0.8}
        onPress={() => {
          addToCart({
            id: 'deal-shoe-101', 
            name: 'Running Shoes', 
            price: 49.00, 
            category: 'Fashion',
            image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800'
          });
        }}
      >
        <View style={styles.dealCard}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800' }} 
            style={styles.dealImage} 
          />
          <View style={{ padding: 15, paddingBottom: 25 }}>
             <Text style={styles.dealTitle}>Running Shoes - $49.00</Text>
             <Text style={{ color: '#666' }}>Limited Time Offer! Tap to Add to Cart.</Text>
          </View>
        </View>
      </TouchableOpacity>

      <View style={{ height: 100 }} /> 
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9', paddingTop: 50 },
  header: { paddingHorizontal: 20, marginBottom: 10 },
  headerTitle: { fontSize: 28, fontWeight: 'bold' },
  searchBox: { paddingHorizontal: 20, marginBottom: 20 },
  searchInput: { backgroundColor: '#fff', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#eee' },
  catScroll: { paddingLeft: 20, marginBottom: 20 },
  catItem: { alignItems: 'center', marginRight: 20 },
  catIcon: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', elevation: 2 },
  catText: { fontSize: 12, marginTop: 5, fontWeight: '500' },
  banner: { margin: 20, backgroundColor: '#FF4747', padding: 25, borderRadius: 15 },
  bannerTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  shopNowBtn: { backgroundColor: '#fff', width: 100, padding: 8, borderRadius: 5, marginTop: 10 },
  shopNowText: { color: '#FF4747', fontWeight: 'bold', textAlign: 'center' },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', paddingHorizontal: 20 },
  dealCard: { margin: 20, backgroundColor: '#fff', borderRadius: 15, overflow: 'hidden', elevation: 3, marginBottom: 20 },
  dealImage: { width: '100%', height: 180 },
  dealTitle: { fontWeight: 'bold', fontSize: 18, color: '#333' },
});