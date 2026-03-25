import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { GRID_ROWS, GRID_COLS, CELL_SIZE, THEME } from '../constants/gameConfig';
import GridCell from './GridCell';
import CaptureRect from './CaptureRect';

export default function GameGrid({ grid, capturedSet, captures, onCellPress }) {
  return (
    <ScrollView
      horizontal
      style={styles.scrollH}
      contentContainerStyle={styles.scrollHContent}
      showsHorizontalScrollIndicator={false}
      bounces={false}
    >
      <ScrollView
        style={styles.scrollV}
        contentContainerStyle={styles.scrollVContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <View style={styles.paper}>
          {grid.map((row, rIdx) => (
            <View key={rIdx} style={styles.row}>
              {row.map((cell, cIdx) => (
                <GridCell
                  key={cIdx}
                  row={rIdx}
                  col={cIdx}
                  player={cell}
                  captured={capturedSet.has(`${rIdx},${cIdx}`)}
                  onPress={onCellPress}
                />
              ))}
            </View>
          ))}

          <View style={StyleSheet.absoluteFill} pointerEvents="none">
            {captures.map((cap, i) => (
              <CaptureRect
                key={i}
                r1={cap.r1}
                c1={cap.c1}
                r2={cap.r2}
                c2={cap.c2}
                player={cap.player}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollH: { 
    flex: 1,
  },
  scrollHContent: { 
    flexGrow: 1, 
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  scrollV: { 
    flex: 1,
  },
  scrollVContent: { 
    flexGrow: 1, 
    justifyContent: 'center', 
    paddingVertical: 16,
  },
  paper: {
    backgroundColor: THEME.paper,
    borderRadius: 20,
    padding: 8,
    shadowColor: THEME.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 12,
    alignSelf: 'flex-start',
  },
  row: { 
    flexDirection: 'row',
  },
});