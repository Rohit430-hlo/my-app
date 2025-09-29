// app/index.tsx
import React from 'react';
import { View, FlatList, Image, StyleSheet, useColorScheme } from 'react-native';
import Header from '../components/header';
import TopNavbar from '@/components/TopNavbar';

const images = [
  'https://static.tvtropes.org/pmwiki/pub/images/j_cena.png',
  'https://m.media-amazon.com/images/I/716FICW6OPL._UF1000,1000_QL80_.jpg',
  'https://i.pinimg.com/736x/03/46/30/034630f54ab341f5c3c3abe99d890b2c.jpg',
  'https://i.ytimg.com/vi/329q9sWsYQE/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLB1aOCgoejTJlCH-jSRB0VxoOY1Eg',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDjv0hSSLyKQXE2j-5SEGvyKfmZutswRBStg&s',
  'https://images2.minutemediacdn.com/image/upload/c_crop,w_792,h_445,x_94,y_5/c_fill,w_720,ar_16:9,f_auto,q_auto,g_auto/images/voltaxMediaLibrary/mmsport/wrestling_on_fannation/01j7vpkaqdyex783cf7r.jpg',
  'https://media.gettyimages.com/id/142809003/photo/miami-gardens-fl-dwayne-the-rock-johnson-looks-on-during-his-match-against-john-cena-during.jpg?s=612x612&w=gi&k=20&c=RhUx_6cCak_9O78oGowD7W8q7nRMHFV5l512YMc8k6E=',
  'https://www.wwe.com/f/styles/wwe_1_1_540/public/2025/08/CODY_04262024gd_0100_headSawp_Profile.png',
  'https://static0.colliderimages.com/wordpress/wp-content/uploads/2025/01/sheamus-wwe-2.png',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRfuEjKkdyj_fPznL1sSyQa2gxOZSr9GdCnWMXdbHW_D_duJTeJKQC5FRVmApii-V_cDk&usqp=CAU',
  'https://sportshub.cbsistatic.com/i/r/2025/04/21/64270d07-b62e-4365-bd39-d0472829f340/thumbnail/1200x675/2bd553c7713b5fa6ed4e49c252d79702/john-cena-belt-wrestlemania-41.jpg',
  '',
];

export default function HomeScreen() {
  const isDark = useColorScheme() === 'dark';

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#000' : '#fff' }]}>
      <TopNavbar/>
      <Header />
      <FlatList
        data={images}
        numColumns={2}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.imageWrapper}>
            <Image source={{ uri: item }} style={styles.image} resizeMode="cover" />
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 70 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageWrapper: {
    flex: 1,
    aspectRatio: 1,
    margin: 8,
    borderRadius: 20,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
