import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '../constants/gameConfig';

export default function GameHeader({ onReset, onInfo }) {
  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.iconBtn} onPress={onInfo}>
        <Ionicons name="help-circle" size={24} color={THEME.inkLight} />
      </TouchableOpacity>

      <View style={styles.titleContainer}>
        <Text style={styles.title}>DOTS</Text>
        <View style={styles.divider} />
      </View>

      <TouchableOpacity style={styles.iconBtn} onPress={onReset}>
        <Ionicons name="refresh" size={24} color={THEME.inkLight} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: THEME.paper,
    borderBottomWidth: 1,
    borderBottomColor: THEME.inkFaint,
  },
  titleContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: THEME.ink,
    letterSpacing: 4,
  },
  divider: {
    width: 30,
    height: 2,
    backgroundColor: THEME.inkFaint,
    marginTop: 4,
    borderRadius: 1,
  },
  iconBtn: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: THEME.bg,
  },
});