import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import { CELL_SIZE } from '../constants/gameConfig';
import GameDot from './GameDot';

export default function GridCell({ row, col, player, captured, onPress }) {
  return (
    <TouchableOpacity
      style={styles.cell}
      onPress={() => onPress(row, col)}
      activeOpacity={0.7}
      disabled={!!player}
    >
      <View style={styles.crossH} />
      <View style={styles.crossV} />
      {player && <GameDot player={player} captured={captured} />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  crossH: {
    position: 'absolute',
    height: 1,
    width: CELL_SIZE,
    backgroundColor: '#A5B4FC',
  },
  crossV: {
    position: 'absolute',
    width: 1,
    height: CELL_SIZE,
    backgroundColor: '#A5B4FC',
  },
});