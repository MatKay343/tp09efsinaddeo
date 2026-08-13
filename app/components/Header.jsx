import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from '../styles/globalStyles';

export default function Header({ onProfile }) {
  return (
    <View style={styles.header}>
      <Text style={styles.logo}>Instagram</Text>
      <View style={styles.headerActions}>
        <TouchableOpacity><Text style={styles.iconText}>♡</Text></TouchableOpacity>
        <TouchableOpacity><Text style={styles.iconText}>⌁</Text></TouchableOpacity>
        <TouchableOpacity onPress={onProfile}><Text style={styles.iconText}>◎</Text></TouchableOpacity>
      </View>
    </View>
  );
}
