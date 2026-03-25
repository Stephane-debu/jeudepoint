import React, { useState } from 'react';
import { View, StyleSheet, StatusBar, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { THEME, PLAYERS, GAME_MODES } from '../constants/gameConfig';
import useGameState from '../hooks/useGameState';
import GameHeader from '../components/GameHeader';
import GameGrid from '../components/GameGrid';
import PlayerBadge from '../components/PlayerBadge';
import WinnerModal from '../components/WinnerModal';
import InfoModal from '../components/InfoModal';
import BotIndicator from '../components/BotIndicator';
import HomeScreen from './HomeScreen';

export default function App() {
  const [mode, setMode] = useState(null);
  const [infoVisible, setInfoVisible] = useState(false);

  const { grid, currentPlayer, capturedSet, captures, scores, winner,
          botThinking, isBot, handleCellPress, reset } = useGameState(mode);

  const handleSelectMode = (m) => setMode(m);
  const handleReset = () => { reset(); setMode(null); };

  if (!mode) return <HomeScreen onSelectMode={handleSelectMode} />;

  const orangeLabel = 'Orange';
  const purpleLabel = isBot ? 'Bot' : 'Violet';

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={THEME.bg} />

      <GameHeader onReset={handleReset} onInfo={() => setInfoVisible(true)} />

      <View style={styles.scores}>
        <PlayerBadge
          player={PLAYERS.ORANGE}
          score={scores.orange}
          isActive={currentPlayer === PLAYERS.ORANGE && !winner}
          label={orangeLabel}
        />
        <PlayerBadge
          player={PLAYERS.PURPLE}
          score={scores.purple}
          isActive={currentPlayer === PLAYERS.PURPLE && !winner}
          label={purpleLabel}
        />
      </View>

      <BotIndicator visible={botThinking} />

      <View style={styles.gridArea}>
        <GameGrid
          grid={grid}
          capturedSet={capturedSet}
          captures={captures}
          onCellPress={handleCellPress}
        />
      </View>

      <WinnerModal visible={!!winner} winner={winner} scores={scores} onReset={handleReset} />
      <InfoModal visible={infoVisible} onClose={() => setInfoVisible(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: THEME.bg },
  scores: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  gridArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 16,
  },
});