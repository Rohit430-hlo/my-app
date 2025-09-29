import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 

const TopNavbar = () => {
  return (
    <View style={styles.navbar}>
      <TouchableOpacity style={styles.leftIcon}>
        <Ionicons name="arrow-back" size={28} color="#fff" />
      </TouchableOpacity>

      <Image
        source={{ uri: 'https://i.pravatar.cc/150?img=3' }} 
        style={styles.profileImage}
      />
    </View>
  );
};

export default TopNavbar;

const styles = StyleSheet.create({
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#000',
    paddingHorizontal: 15,
    paddingVertical: 10,
    paddingTop: 40, 
  },
  leftIcon: {
    padding: 5,
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#fff',
  },
});
