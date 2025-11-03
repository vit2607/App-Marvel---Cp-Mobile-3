import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Share
} from 'react-native';

const FIAP_COLORS = {
  primary: '#E91C5D',
  secondary: '#C4185C',
  background: '#F5F5F5',
  text: '#333333',
  white: '#FFFFFF'
};

export default function CharacterDetailScreen({ route, navigation }) {
  const { character } = route.params;

  const shareCharacter = async () => {
    try {
      await Share.share({
        message: `Confira este personagem da Marvel: ${character.name} - ${character.description}`,
        title: character.name,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const getPowerLevel = (comics) => {
    if (comics > 2000) return 'Lendário';
    if (comics > 1500) return 'Épico';
    if (comics > 1000) return 'Heróico';
    return 'Emergente';
  };

  const getPowerStars = (comics) => {
    if (comics > 2000) return '⭐⭐⭐⭐⭐';
    if (comics > 1500) return '⭐⭐⭐⭐';
    if (comics > 1000) return '⭐⭐⭐';
    return '⭐⭐';
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.heroSection}>
        <Text style={styles.heroEmoji}>{character.thumbnail}</Text>
        <Text style={styles.heroName}>{character.name}</Text>
        <Text style={styles.powerLevel}>{getPowerLevel(character.comics)}</Text>
        <Text style={styles.powerStars}>{getPowerStars(character.comics)}</Text>
      </View>

      <View style={styles.descriptionCard}>
        <Text style={styles.sectionTitle}>📖 Descrição</Text>
        <Text style={styles.description}>
          {character.description || 'Este é um dos personagens mais icônicos do universo Marvel, conhecido por suas aventuras épicas e poderes extraordinários.'}
        </Text>
      </View>

      <View style={styles.statsCard}>
        <Text style={styles.sectionTitle}>📊 Estatísticas</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <View style={styles.statIcon}>
              <Text style={styles.statEmoji}>📚</Text>
            </View>
            <View style={styles.statContent}>
              <Text style={styles.statNumber}>{character.comics.toLocaleString()}</Text>
              <Text style={styles.statLabel}>Comics</Text>
            </View>
          </View>

          <View style={styles.statItem}>
            <View style={styles.statIcon}>
              <Text style={styles.statEmoji}>📺</Text>
            </View>
            <View style={styles.statContent}>
              <Text style={styles.statNumber}>{character.series.toLocaleString()}</Text>
              <Text style={styles.statLabel}>Séries</Text>
            </View>
          </View>

          <View style={styles.statItem}>
            <View style={styles.statIcon}>
              <Text style={styles.statEmoji}>📝</Text>
            </View>
            <View style={styles.statContent}>
              <Text style={styles.statNumber}>{character.stories.toLocaleString()}</Text>
              <Text style={styles.statLabel}>Histórias</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.powersCard}>
        <Text style={styles.sectionTitle}>⚡ Poderes e Habilidades</Text>
        <View style={styles.powersGrid}>
          <View style={styles.powerItem}>
            <Text style={styles.powerLabel}>Força</Text>
            <Text style={styles.powerValue}>{getPowerStars(character.comics)}</Text>
          </View>
          <View style={styles.powerItem}>
            <Text style={styles.powerLabel}>Velocidade</Text>
            <Text style={styles.powerValue}>{getPowerStars(character.comics - 200)}</Text>
          </View>
          <View style={styles.powerItem}>
            <Text style={styles.powerLabel}>Inteligência</Text>
            <Text style={styles.powerValue}>{getPowerStars(character.comics + 100)}</Text>
          </View>
          <View style={styles.powerItem}>
            <Text style={styles.powerLabel}>Resistência</Text>
            <Text style={styles.powerValue}>{getPowerStars(character.comics - 100)}</Text>
          </View>
        </View>
      </View>

      <View style={styles.universeCard}>
        <Text style={styles.sectionTitle}>🌌 Universo Marvel</Text>
        <Text style={styles.universeText}>
          Este personagem faz parte do vasto Universo Marvel, interagindo com outros heróis e vilões em histórias épicas que moldam o destino da Terra e além.
        </Text>
        
        <View style={styles.universeBadges}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Terra-616</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>MCU</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Comics</Text>
          </View>
        </View>
      </View>

      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.shareButton} onPress={shareCharacter}>
          <Text style={styles.shareButtonText}>📤 Compartilhar</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Voltar aos Personagens</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.apiFooter}>
        <Text style={styles.apiFooterText}>
          📡 Dados fornecidos pela Marvel API
        </Text>
        <Text style={styles.apiFooterSubtext}>
          developer.marvel.com
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: FIAP_COLORS.background,
  },
  contentContainer: {
    padding: 20,
  },
  heroSection: {
    backgroundColor: FIAP_COLORS.white,
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  heroEmoji: {
    fontSize: 80,
    marginBottom: 15,
  },
  heroName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: FIAP_COLORS.primary,
    textAlign: 'center',
    marginBottom: 10,
  },
  powerLevel: {
    fontSize: 16,
    fontWeight: '600',
    color: FIAP_COLORS.secondary,
    marginBottom: 5,
  },
  powerStars: {
    fontSize: 16,
  },
  descriptionCard: {
    backgroundColor: FIAP_COLORS.white,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: FIAP_COLORS.text,
    marginBottom: 15,
  },
  description: {
    fontSize: 14,
    color: FIAP_COLORS.text,
    lineHeight: 22,
  },
  statsCard: {
    backgroundColor: FIAP_COLORS.white,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statsGrid: {
    gap: 15,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 15,
  },
  statIcon: {
    marginRight: 15,
  },
  statEmoji: {
    fontSize: 24,
  },
  statContent: {
    flex: 1,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: FIAP_COLORS.primary,
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  powersCard: {
    backgroundColor: FIAP_COLORS.white,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  powersGrid: {
    gap: 12,
  },
  powerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  powerLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: FIAP_COLORS.text,
  },
  powerValue: {
    fontSize: 16,
  },
  universeCard: {
    backgroundColor: FIAP_COLORS.white,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  universeText: {
    fontSize: 14,
    color: FIAP_COLORS.text,
    lineHeight: 20,
    marginBottom: 15,
  },
  universeBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  badge: {
    backgroundColor: FIAP_COLORS.primary,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  badgeText: {
    color: FIAP_COLORS.white,
    fontSize: 12,
    fontWeight: '600',
  },
  actionButtons: {
    gap: 12,
    marginBottom: 20,
  },
  shareButton: {
    backgroundColor: FIAP_COLORS.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  shareButtonText: {
    color: FIAP_COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  backButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: FIAP_COLORS.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  backButtonText: {
    color: FIAP_COLORS.primary,
    fontSize: 16,
    fontWeight: 'bold',
  },
  apiFooter: {
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: FIAP_COLORS.primary,
  },
  apiFooterText: {
    fontSize: 12,
    fontWeight: '600',
    color: FIAP_COLORS.text,
  },
  apiFooterSubtext: {
    fontSize: 10,
    color: '#666',
    marginTop: 2,
  },
});