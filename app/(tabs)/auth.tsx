import { useRouter } from 'expo-router';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth'; // Added createUser
import React, { useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useCart } from '../../CartContext';
import { auth } from '../../firebaseConfig';

export default function AuthScreen() {
  const router = useRouter();
  const { loginUser } = useCart();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // --- LOGIN FUNCTION ---
  const handleLogin = async () => {
    if (!email || !password) return Alert.alert("Error", "Fill in all fields");
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      loginUser();
      router.replace('/');
    } catch (error: any) {
      Alert.alert("Login Failed", "Incorrect credentials.");
    } finally { setLoading(false); }
  };

  // --- SIGN UP FUNCTION (The Dynamic Way!) ---
  const handleSignUp = async () => {
    if (!email || !password) return Alert.alert("Error", "Fill in all fields");
    if (password.length < 6) return Alert.alert("Error", "Password must be at least 6 characters");

    setLoading(true);
    try {
      // This creates the user in Firebase automatically!
      await createUserWithEmailAndPassword(auth, email.trim(), password);
      
      loginUser(); // Log them in immediately after they sign up
      Alert.alert("Success", "Account created successfully!");
      router.replace('/');
    } catch (error: any) {
      Alert.alert("Sign Up Error", error.message);
    } finally { setLoading(false); }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>TruyOn Store</Text>
        
        <TextInput 
          placeholder="Email" 
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        <TextInput 
          placeholder="Password" 
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        
        {/* Main Login Button */}
        <TouchableOpacity style={styles.loginBtn} onPress={handleLogin} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Login</Text>}
        </TouchableOpacity>

        {/* New Sign Up Button */}
        <TouchableOpacity style={styles.signUpBtn} onPress={handleSignUp} disabled={loading}>
          <Text style={styles.signUpText}>Don't have an account? Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' },
  card: { width: '85%', backgroundColor: '#fff', padding: 25, borderRadius: 20, elevation: 5 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', color: '#FF4747' },
  input: { backgroundColor: '#f9f9f9', padding: 15, borderRadius: 10, marginBottom: 15, borderWidth: 1, borderColor: '#eee' },
  loginBtn: { backgroundColor: '#000', padding: 15, borderRadius: 10, height: 55, justifyContent: 'center' },
  btnText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  signUpBtn: { marginTop: 20 },
  signUpText: { color: '#666', textAlign: 'center', fontSize: 14 }
});