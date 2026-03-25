import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, THEME, PLAYERS } from '../constants/gameConfig';

export default function WinnerModal({ visible, winner, scores, onReset }) {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const isDraw = winner === 'draw';
  const color = isDraw ? THEME.accent : COLORS[winner]?.dot;
  const icon = isDraw ? 'happy' : 'trophy';
  const label = isDraw
    ? 'Match nul !'
    : winner === PLAYERS.ORANGE ? 'Orange gagne !' : 'Violet gagne !';

  useEffect(() => {
    if (visible) {
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        tension: 50,
        useNativeDriver: true,
      }).start();
    } else {
      scaleAnim.setValue(0);
    }
  }, [visible]);

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <Animated.View style={[styles.card, { transform: [{ scale: scaleAnim }] }]}>
          <View style={[styles.iconCircle, { backgroundColor: color + '20' }]}>
            <Ionicons name={icon} size={48} color={color} />
          </View>
          <Text style={[styles.title, { color }]}>{label}</Text>

          <View style={styles.scoresContainer}>
            <View style={styles.scoreItem}>
              <View style={[styles.scoreDot, { backgroundColor: COLORS.orange.dot }]} />
              <Text style={[styles.scoreNumber, { color: COLORS.orange.dot }]}>{scores.orange}</Text>
              <Text style={styles.scoreLabel}>Orange</Text>
            </View>
            <View style={styles.vsDivider}>
              <Text style={styles.vsText}>VS</Text>
            </View>
            <View style={styles.scoreItem}>
              <View style={[styles.scoreDot, { backgroundColor: COLORS.purple.dot }]} />
              <Text style={[styles.scoreNumber, { color: COLORS.purple.dot }]}>{scores.purple}</Text>
              <Text style={styles.scoreLabel}>Violet</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.resetButton} onPress={onReset}>
            <Ionicons name="refresh" size={20} color={THEME.white} />
            <Text style={styles.resetButtonText}>Nouvelle partie</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: THEME.paper,
    borderRadius: 32,
    padding: 32,
    alignItems: 'center',
    gap: 20,
    width: '100%',
    maxWidth: 320,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 30,
    elevation: 20,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  scoresContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingVertical: 16,
  },
  scoreItem: {
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  scoreDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  scoreNumber: {
    fontSize: 40,
    fontWeight: '800',
  },
  scoreLabel: {
    fontSize: 12,
    color: THEME.inkLight,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  vsDivider: {
    paddingHorizontal: 16,
  },
  vsText: {
    fontSize: 14,
    color: THEME.inkLight,
    fontWeight: '700',
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: THEME.accent,
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 40,
    marginTop: 8,
  },
  resetButtonText: {
    color: THEME.white,
    fontWeight: '700',
    fontSize: 16,
  },
});