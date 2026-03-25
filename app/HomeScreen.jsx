import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { THEME, COLORS, GAME_MODES } from '../constants/gameConfig';

const MODES = [
  {
    key: GAME_MODES.LOCAL,
    icon: 'people',
    label: 'Local',
    sub: 'Deux joueurs',
    description: 'Affrontez un ami',
    color: COLORS.orange.dot,
    bg: COLORS.orange.capture,
    gradient: COLORS.orange.gradient,
  },
  {
    key: GAME_MODES.BOT_EASY,
    icon: 'game-controller',
    label: 'Facile',
    sub: 'Bot Débutant',
    description: 'Idéal pour apprendre',
    color: '#10B981',
    bg: 'rgba(16,185,129,0.1)',
    gradient: ['#10B981', '#059669'],
  },
  {
    key: GAME_MODES.BOT_NORMAL,
    icon: 'hardware-chip',
    label: 'Normal',
    sub: 'Bot Intermédiaire',
    description: 'Défi équilibré',
    color: '#F59E0B',
    bg: 'rgba(245,158,11,0.1)',
    gradient: ['#F59E0B', '#D97706'],
  },
  {
    key: GAME_MODES.BOT_HARD,
    icon: 'flash',
    label: 'Difficile',
    sub: 'Bot Expert',
    description: 'Testez vos limites',
    color: COLORS.purple.dot,
    bg: COLORS.purple.capture,
    gradient: COLORS.purple.gradient,
  },
];

export default function HomeScreen({ onSelectMode }) {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={THEME.bg} />
      
      <View style={styles.hero}>
        <Animated.View style={styles.logoContainer}>
          <Text style={styles.title}>JEU DE POINT </Text>
          <Text style={styles.subtitle}>Encerclez(carré ou réctangle). Capturez. Gagnez.</Text>
        </Animated.View>
      </View>

      {/* Grille 2x2 pour les modes de jeu */}
      <View style={styles.modesContainer}>
        <Text style={styles.sectionTitle}>Choisissez votre mode de jeu</Text>
        <View style={styles.modesGrid}>
          {MODES.map((m, index) => (
            <TouchableOpacity
              key={m.key}
              style={[styles.modeCard]}
              onPress={() => onSelectMode(m.key)}
              activeOpacity={0.85}
            >
              <View style={[styles.cardGlow, { backgroundColor: m.color + '20' }]} />
              <View style={[styles.iconContainer, { backgroundColor: m.color }]}>
                <Ionicons name={m.icon} size={32} color={THEME.white} />
              </View>
              <Text style={[styles.modeLabel, { color: m.color }]}>{m.label}</Text>
              <Text style={styles.modeSub}>{m.sub}</Text>
              <Text style={styles.modeDescription}>{m.description}</Text>
              <View style={styles.cardFooter}>
                <View style={[styles.indicator, { backgroundColor: m.color }]} />
                <Ionicons name="play-circle" size={20} color={m.color} />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: THEME.bg,
  },
  hero: {
    paddingTop: 30,
    paddingBottom: 20,
  },
  logoContainer: {
    alignItems: 'center',
  },
  dotsAnimation: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
    justifyContent: 'center',
  },
  heroDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  heroDotMedium: {
    width: 18,
    height: 18,
    borderRadius: 9,
    opacity: 0.8,
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
    color: THEME.ink,
    letterSpacing: 2,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: THEME.inkLight,
    fontWeight: '500',
    letterSpacing: 1,
  },
  modesContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: THEME.inkLight,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 16,
    marginLeft: 8,
  },
  modesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
  },
  modeCard: {
    width: '47%',
    backgroundColor: THEME.paper,
    borderRadius: 24,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
    position: 'relative',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: THEME.inkFaint,
  },
  cardGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
  },
  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  modeLabel: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  modeSub: {
    fontSize: 13,
    color: THEME.inkLight,
    fontWeight: '600',
    marginBottom: 4,
  },
  modeDescription: {
    fontSize: 11,
    color: THEME.inkLight,
    textAlign: 'center',
    marginBottom: 16,
    opacity: 0.8,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: THEME.inkFaint,
  },
  indicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  footerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: THEME.paper,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 30,
    shadowColor: '#201f1f',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 2,
  },
  footerText: {
    fontSize: 12,
    color: THEME.inkLight,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});