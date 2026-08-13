import React from 'react';
import { View, Text, Image, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../styles/globalStyles';

export default function ProfileScreen({ route, navigation }) {
  const posts = route.params?.posts || [];
  const gridPosts = posts.length ? posts : Array.from({ length: 12 }, (_, i) => ({ id: `profile-${i}`, image: `https://cataas.com/cat?type=square&cache=${i}` }));
  const avatar = gridPosts[0]?.image || 'https://cataas.com/cat?type=square';

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.detailHeader}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Text style={styles.back}>‹</Text></TouchableOpacity>
        <Text style={styles.detailTitle}>michi.world</Text>
        <Text style={styles.iconText}>☰</Text>
      </View>
      <FlatList
        data={gridPosts}
        numColumns={3}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={(
          <View style={styles.profileHeader}>
            <View style={styles.profileTop}>
              <Image source={{ uri: avatar }} style={styles.profileAvatar} />
              <View style={styles.stats}>
                <View style={styles.stat}><Text style={styles.statNumber}>{gridPosts.length}</Text><Text style={styles.statLabel}>Publicaciones</Text></View>
                <View style={styles.stat}><Text style={styles.statNumber}>12,4 K</Text><Text style={styles.statLabel}>Seguidores</Text></View>
                <View style={styles.stat}><Text style={styles.statNumber}>487</Text><Text style={styles.statLabel}>Seguidos</Text></View>
              </View>
            </View>
            <Text style={styles.profileName}>Michi World</Text>
            <Text style={styles.bio}>Fotos de gatos, siestas y momentos importantes 🐾</Text>
            <TouchableOpacity style={styles.editButton}><Text style={styles.editText}>Editar perfil</Text></TouchableOpacity>
          </View>
        )}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.gridItem} activeOpacity={0.9} onPress={() => navigation.navigate('PostDetail', { post: item })}>
            <Image source={{ uri: item.image }} style={styles.gridImage} resizeMode="cover" />
          </TouchableOpacity>
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.grid}
      />
    </SafeAreaView>
  );
}
