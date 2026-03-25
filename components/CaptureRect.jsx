import React from 'react';
import { View, StyleSheet } from 'react-native';
import { CELL_SIZE, COLORS } from '../constants/gameConfig';

export default function CaptureRect({ r1, c1, r2, c2, player }) {
  const color = COLORS[player];
  const top = r1 * CELL_SIZE + CELL_SIZE / 2;
  const left = c1 * CELL_SIZE + CELL_SIZE / 2;
  const width = (c2 - c1) * CELL_SIZE;
  const height = (r2 - r1) * CELL_SIZE;

  return (
    <View
      style={[
        styles.rect,
        {
          top,
          left,
          width,
          height,
          backgroundColor: color.capture,
          borderColor: color.border,
        }
      ]}
    />
  );
}

const styles = StyleSheet.create({
  rect: {
    position: 'absolute',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: 3,
  },
});