import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen({ navigation }) {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {

    const storedUser = await AsyncStorage.getItem("USER_DATA");

    if (!storedUser) {
      Alert.alert("No user found", "Please register first");
      return;
    }

    const parsedUser = JSON.parse(storedUser);

    if (email === parsedUser.email && password === parsedUser.password) {
      navigation.replace("MainApp");
    } else {
      Alert.alert("Login Failed", "Invalid credentials");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Enter Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        placeholder="Enter Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={{ color:"#fff" }}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate("Register")}
        style={{ marginTop:15 }}
      >
        <Text style={{ color:"blue", textAlign:"center" }}>
          Don't have an account? Register
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, justifyContent:'center', padding:20 },
  title:{ fontSize:22, fontWeight:'bold', marginBottom:20 },
  input:{
    borderWidth:1,
    padding:12,
    borderRadius:8,
    marginBottom:15
  },
  button:{
    backgroundColor:"#007bff",
    padding:15,
    borderRadius:8,
    alignItems:'center'
  }
});