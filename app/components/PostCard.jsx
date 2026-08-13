import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import PostActions from './PostActions';
import { styles } from '../styles/globalStyles';

export default function PostCard({ post, onPress, onProfile }) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes);

  function toggleLike() {
    setLiked((current) => {
      setLikes((value) => (current ? value - 1 : value + 1));
      return !current;
    });
  }

  return (
    <View style={styles.post}>
      <View style={styles.postHeader}>
        <TouchableOpacity onPress={onProfile}>
          <Image source={{ uri: post.avatar }} style={styles.avatar} />
        </TouchableOpacity>
        <View style={styles.postUser}>
          <Text style={styles.username}>{post.username}</Text>
          <Text style={styles.location}>{post.location}</Text>
        </View>
        <Text style={styles.more}>•••</Text>
      </View>

      <TouchableOpacity activeOpacity={0.95} onPress={onPress}>
        <Image source={{ uri: post.image }} style={styles.postImage} resizeMode="cover" />
      </TouchableOpacity>

      <PostActions liked={liked} onLike={toggleLike} />
      <Text style={styles.likes}>{likes.toLocaleString()} Me gusta</Text>
      <Text style={styles.caption}>
        <Text style={styles.username}>{post.username}</Text> {post.caption}
      </Text>
    </View>
  );
}
