import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import PostActions from '../components/PostActions';
import { styles } from '../styles/globalStyles';

const comments = [
  { user: 'sofi.cat', text: 'Qué hermoso gatito 😻' },
  { user: 'michi.world', text: 'Necesito uno así en mi casa.' },
  { user: 'gatitos.ar', text: 'La expresión JAJA.' },
];

export default function PostDetailScreen({ route, navigation }) {
  const { post } = route.params;
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes);

  function toggleLike() {
    setLiked((current) => {
      setLikes((value) => (current ? value - 1 : value + 1));
      return !current;
    });
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.detailHeader}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Text style={styles.back}>‹</Text></TouchableOpacity>
        <Text style={styles.detailTitle}>Publicación</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Profile', { posts: [post] })}><Text style={styles.iconText}>◎</Text></TouchableOpacity>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.postHeader}>
          <Image source={{ uri: post.avatar }} style={styles.avatar} />
          <View style={styles.postUser}><Text style={styles.username}>{post.username}</Text><Text style={styles.location}>{post.location}</Text></View>
        </View>
        <Image source={{ uri: post.image }} style={styles.detailImage} resizeMode="cover" />
        <PostActions liked={liked} onLike={toggleLike} />
        <Text style={styles.likes}>{likes.toLocaleString()} Me gusta</Text>
        <Text style={styles.caption}><Text style={styles.username}>{post.username}</Text> {post.caption}</Text>
        <View style={styles.commentsBox}>
          <Text style={styles.commentsTitle}>Comentarios</Text>
          {comments.map((comment) => (
            <View key={comment.user} style={styles.commentRow}>
              <Image source={{ uri: post.avatar }} style={styles.avatarSmall} />
              <Text style={styles.commentText}><Text style={styles.username}>{comment.user}</Text> {comment.text}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
