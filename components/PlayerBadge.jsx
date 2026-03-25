import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, THEME } from '../constants/gameConfig';

export default function PlayerBadge({ player, score, isActive, label }) {
  const color = COLORS[player];
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  React.useEffect(() => {
    if (isActive) {
      Animated.spring(scaleAnim, {
        toValue: 1.05,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }).start();
    }
  }, [isActive]);

  return (
    <Animated.View style={[
      styles.badge,
      isActive && styles.activeBadge,
      { transform: [{ scale: scaleAnim }] }
    ]}>
      <View style={[styles.dotIndicator, { backgroundColor: color.dot }]} />
      <View style={styles.info}>
        <Text style={[styles.label, { color: color.text }]}>{label}</Text>
        <Text style={[styles.score, { color: color.dot }]}>{score}</Text>
      </View>
      {isActive && (
        <View style={[styles.activeIndicator, { backgroundColor: color.dot }]} />
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.paper,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minWidth: 120,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 3,
  },
  activeBadge: {
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 6,
  },
  dotIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  info: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  score: {
    fontSize: 28,
    fontWeight: '800',
    lineHeight: 34,
  },
  activeIndicator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    position: 'absolute',
    bottom: 8,
    right: 16,
  },
});