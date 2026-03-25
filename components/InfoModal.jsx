import React from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME, COLORS } from '../constants/gameConfig';

const rules = [
  { icon: 'finger-print', text: 'Appuyez sur une intersection pour placer votre point' },
  { icon: 'people', text: 'Les joueurs jouent à tour de rôle' },
  { icon: 'square', text: 'Formez un carré ou rectangle avec vos points' },
  { icon: 'scan', text: 'Les points adverses à l\'intérieur sont capturés' },
  { icon: 'trophy', text: 'Le joueur avec le plus de points capturés gagne' },
];

export default function InfoModal({ visible, onClose }) {
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.title}>Comment jouer</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={24} color={THEME.inkLight} />
            </TouchableOpacity>
          </View>

          <View style={styles.rulesContainer}>
            {rules.map((r, i) => (
              <View key={i} style={styles.ruleItem}>
                <View style={styles.ruleIcon}>
                  <Ionicons name={r.icon} size={20} color={THEME.accent} />
                </View>
                <Text style={styles.ruleText}>{r.text}</Text>
              </View>
            ))}
          </View>

          <View style={styles.tipContainer}>
            <Ionicons name="bulb" size={18} color={THEME.accent} />
            <Text style={styles.tipText}>Astuce : Plus le rectangle est grand, plus vous capturez de points !</Text>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },
  card: {
    backgroundColor: THEME.paper,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 24,
    gap: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: THEME.ink,
  },
  closeButton: {
    padding: 4,
  },
  rulesContainer: {
    gap: 16,
  },
  ruleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  ruleIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: THEME.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ruleText: {
    flex: 1,
    fontSize: 14,
    color: THEME.ink,
    lineHeight: 20,
    fontWeight: '500',
  },
  tipContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: THEME.bg,
    padding: 14,
    borderRadius: 16,
    marginTop: 8,
  },
  tipText: {
    flex: 1,
    fontSize: 13,
    color: THEME.inkLight,
    fontWeight: '500',
    lineHeight: 18,
  },
});