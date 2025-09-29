// components/Header.tsx
import React from 'react';
import { View, Text, StyleSheet, Image, useColorScheme } from 'react-native';

export default function Header() {
  const isDark = useColorScheme() === 'dark';

  return (
    <View style={[styles.header, { backgroundColor: isDark ? '#000' : '#fff' }]}>
      <Text style={[styles.navText, { color: '#888' }]}>Followers</Text>
      <Text style={[styles.title, { color: isDark ? '#fff' : '#000' }]}>Saved</Text>
      <Text style={[styles.navText, { color: '#888' }]}>Following</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingBottom: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#ddd',
  },
  navText: {
    fontSize: 16,
    flex: 1,
    textAlign: 'center',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 22,
    flex: 1,
    textAlign: 'center',
  },
  profile: {
    width: 35,
    height: 35,
    borderRadius: 20,
    marginLeft: 10,
  },
});
