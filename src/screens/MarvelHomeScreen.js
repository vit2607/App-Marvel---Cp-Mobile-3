import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image
} from 'react-native';

const FIAP_COLORS = {
  primary: '#E91C5D',
  secondary: '#C4185C',
  background: '#F5F5F5',
  text: '#333333',
  white: '#FFFFFF'
};

export default function HomeScreen({ navigation }) {
  const navigateToCharacters = () => {
    navigation.navigate('Characters');
  };

  const navigateToAbout = () => {
    navigation.navigate('About');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Bem-vindo ao</Text>
        <Text style={styles.marvelTitle}>MARVEL HEROES</Text>
        <Text style={styles.subtitle}>Explore o universo dos super-heróis</Text>
      </View>

      <View style={styles.featuredHero}>
        <Text style={styles.featuredTitle}>Personagem em Destaque</Text>
        <View style={styles.heroCard}>
          <Text style={styles.heroEmoji}>🦸‍♂️</Text>
          <Text style={styles.heroName}>Iron Man</Text>
          <Text style={styles.heroDescription}>
            Tony Stark, um gênio bilionário e filantropo, usa sua armadura de alta tecnologia para proteger o mundo como Iron Man.
          </Text>
          <View style={styles.heroStats}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Força</Text>
              <Text style={styles.statValue}>⭐⭐⭐⭐⭐</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Inteligência</Text>
              <Text style={styles.statValue}>⭐⭐⭐⭐⭐</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Velocidade</Text>
              <Text style={styles.statValue}>⭐⭐⭐⭐</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>Ações Rápidas</Text>
        
        <TouchableOpacity style={styles.actionButton} onPress={navigateToCharacters}>
          <Text style={styles.actionEmoji}>🦸</Text>
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>Ver Todos os Personagens</Text>
            <Text style={styles.actionSubtitle}>Explore a lista completa de heróis Marvel</Text>
          </View>
          <Text style={styles.actionArrow}>→</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={navigateToAbout}>
          <Text style={styles.actionEmoji}>ℹ️</Text>
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>Sobre o App</Text>
            <Text style={styles.actionSubtitle}>Informações sobre APIs e desenvolvimento</Text>
          </View>
          <Text style={styles.actionArrow}>→</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.stats}>
        <Text style={styles.sectionTitle}>Estatísticas</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>500+</Text>
            <Text style={styles.statLabel}>Personagens</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>80+</Text>
            <Text style={styles.statLabel}>Anos Marvel</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>∞</Text>
            <Text style={styles.statLabel}>Aventuras</Text>
          </View>
        </View>
      </View>

      <View style={styles.apiInfo}>
        <Text style={styles.sectionTitle}>Tecnologia</Text>
        <View style={styles.techCard}>
          <Text style={styles.techTitle}>🔴 React Native + APIs</Text>
          <Text style={styles.techDescription}>
            Este app consome a API oficial da Marvel para trazer informações em tempo real dos personagens.
          </Text>
          <View style={styles.techBadges}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Marvel API</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Reqres Login</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>React Native</Text>
            </View>
          </View>
        </View>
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
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  welcomeText: {
    fontSize: 16,
    color: FIAP_COLORS.text,
  },
  marvelTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: FIAP_COLORS.primary,
    letterSpacing: 2,
    marginTop: 5,
  },
  subtitle: {
    fontSize: 14,
    color: FIAP_COLORS.text,
    marginTop: 5,
    textAlign: 'center',
  },
  featuredHero: {
    marginBottom: 30,
  },
  featuredTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: FIAP_COLORS.text,
    marginBottom: 15,
  },
  heroCard: {
    backgroundColor: FIAP_COLORS.white,
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  heroEmoji: {
    fontSize: 50,
    marginBottom: 10,
  },
  heroName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: FIAP_COLORS.primary,
    marginBottom: 10,
  },
  heroDescription: {
    fontSize: 14,
    color: FIAP_COLORS.text,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  heroStats: {
    width: '100%',
  },
  statItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  quickActions: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: FIAP_COLORS.text,
    marginBottom: 15,
  },
  actionButton: {
    backgroundColor: FIAP_COLORS.white,
    borderRadius: 12,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  actionEmoji: {
    fontSize: 24,
    marginRight: 15,
  },
  actionContent: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: FIAP_COLORS.text,
  },
  actionSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  actionArrow: {
    fontSize: 18,
    color: FIAP_COLORS.primary,
  },
  stats: {
    marginBottom: 30,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: FIAP_COLORS.white,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: FIAP_COLORS.primary,
  },
  statLabel: {
    fontSize: 12,
    color: FIAP_COLORS.text,
    marginTop: 5,
    textAlign: 'center',
  },
  statValue: {
    fontSize: 14,
    color: '#FFD700',
  },
  apiInfo: {
    marginBottom: 20,
  },
  techCard: {
    backgroundColor: FIAP_COLORS.white,
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  techTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: FIAP_COLORS.text,
    marginBottom: 10,
  },
  techDescription: {
    fontSize: 14,
    color: FIAP_COLORS.text,
    lineHeight: 20,
    marginBottom: 15,
  },
  techBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  badge: {
    backgroundColor: FIAP_COLORS.primary,
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
  },
  badgeText: {
    color: FIAP_COLORS.white,
    fontSize: 12,
    fontWeight: '600',
  },
});