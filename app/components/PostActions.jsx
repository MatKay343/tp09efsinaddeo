import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from '../styles/globalStyles';

export default function PostActions({ liked, onLike }) {
  return (
    <View style={styles.actions}>
      <TouchableOpacity onPress={onLike} style={styles.actionButton} activeOpacity={0.7}>
        <Text style={[styles.actionIcon, liked && { color: '#ed4956' }]}>{liked ? '♥' : '♡'}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.actionButton}><Text style={styles.actionIcon}>◯</Text></TouchableOpacity>
      <TouchableOpacity style={styles.actionButton}><Text style={styles.actionIcon}>↗</Text></TouchableOpacity>
      <View style={styles.spacer} />
      <TouchableOpacity><Text style={styles.actionIcon}>▱</Text></TouchableOpacity>
    </View>
  );
}
