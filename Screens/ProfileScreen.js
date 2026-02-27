import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert
} from 'react-native';

import { useState, useEffect } from 'react';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProfileScreen({ navigation }) {

  const [image, setImage] = useState(null);

  useEffect(() => {
    loadImage();
  }, []);

  const loadImage = async () => {
    const savedImage = await AsyncStorage.getItem("PROFILE_IMAGE");
    if (savedImage) {
      setImage(savedImage);
    }
  };

  const pickImage = async () => {

    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission Required", "Allow gallery access");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      const selectedUri = result.assets[0].uri;
      setImage(selectedUri);

      // Save locally
      await AsyncStorage.setItem("PROFILE_IMAGE", selectedUri);
    }
  };

  return (
    <ScrollView style={styles.container}>

      {/* Profile Header */}
      <View style={styles.header}>
        <Image
          source={{
            uri: image || "https://i.pravatar.cc/150?img=12"
          }}
          style={styles.avatar}
        />

        <TouchableOpacity onPress={pickImage}>
          <Text style={styles.changePhoto}>Change Photo</Text>
        </TouchableOpacity>

        <Text style={styles.name}>Karthikeyan M</Text>
        <Text style={styles.role}>React Native Developer</Text>
      </View>

      {/* Logout */}
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() => navigation.replace("Login")}
      >
        <Text style={{ color:"#fff", fontWeight:"bold" }}>Logout</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:"#f2f4f7"
  },
  header:{
    alignItems:'center',
    paddingVertical:30,
    backgroundColor:"#007bff"
  },
  avatar:{
    width:120,
    height:120,
    borderRadius:60,
    marginBottom:10
  },
  changePhoto:{
    color:"#fff",
    marginBottom:10
  },
  name:{
    color:"#fff",
    fontSize:20,
    fontWeight:'bold'
  },
  role:{
    color:"#e0e0e0",
    marginTop:5
  },
  logoutButton:{
    backgroundColor:"#e53935",
    margin:20,
    padding:15,
    borderRadius:8,
    alignItems:'center'
  }
});