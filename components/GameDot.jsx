import React from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { COLORS, DOT_RADIUS } from '../constants/gameConfig';

export default function GameDot({ player, captured, size = DOT_RADIUS * 2 }) {
  if (!player) return null;
  const color = COLORS[player];
  const isCaptured = captured;

  return (
    <View style={[
      styles.dot,
      {
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: isCaptured ? color.dotLight : color.dot,
        borderColor: color.border,
        opacity: isCaptured ? 0.5 : 1,
        borderWidth: isCaptured ? 1.5 : 2,
        shadowColor: color.dot,
      }
    ]} />
  );
}

const styles = StyleSheet.create({
  dot: {
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
});