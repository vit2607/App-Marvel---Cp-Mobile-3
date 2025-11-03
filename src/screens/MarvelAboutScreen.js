import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking
} from 'react-native';

const FIAP_COLORS = {
  primary: '#E91C5D',
  secondary: '#C4185C',
  background: '#F5F5F5',
  text: '#333333',
  white: '#FFFFFF'
};

export default function AboutScreen({ navigation }) {
  const openLink = (url) => {
    Linking.openURL(url);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.appTitle}>MARVEL HEROES</Text>
        <Text style={styles.subtitle}>CheckPoint 3 - FIAP</Text>
        <Text style={styles.version}>Versão 1.0.0</Text>
      </View>

      <View style={styles.projectCard}>
        <Text style={styles.sectionTitle}>📱 Sobre o Projeto</Text>
        <Text style={styles.description}>
          Este aplicativo foi desenvolvido como parte do CheckPoint 3 da FIAP, demonstrando o consumo de APIs externas em React Native. O app consome duas APIs principais:
        </Text>
        
        <View style={styles.apiList}>
          <View style={styles.apiItem}>
            <Text style={styles.apiEmoji}>🔐</Text>
            <View style={styles.apiContent}>
              <Text style={styles.apiName}>Reqres Login API</Text>
              <Text style={styles.apiUrl}>https://reqres.in/api/login</Text>
              <Text style={styles.apiDesc}>Sistema de autenticação para acesso ao app</Text>
            </View>
          </View>

          <View style={styles.apiItem}>
            <Text style={styles.apiEmoji}>🦸</Text>
            <View style={styles.apiContent}>
              <Text style={styles.apiName}>Marvel Characters API</Text>
              <Text style={styles.apiUrl}>https://developer.marvel.com/</Text>
              <Text style={styles.apiDesc}>Lista oficial de personagens Marvel</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.featuresCard}>
        <Text style={styles.sectionTitle}>✨ Funcionalidades</Text>
        <View style={styles.featuresList}>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>🔑</Text>
            <Text style={styles.featureText}>Sistema de login com API externa</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>🦸</Text>
            <Text style={styles.featureText}>Lista de personagens Marvel</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>📊</Text>
            <Text style={styles.featureText}>Detalhes e estatísticas dos heróis</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>🎨</Text>
            <Text style={styles.featureText}>Interface com cores da FIAP</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>📱</Text>
            <Text style={styles.featureText}>Navegação Tab e Stack</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>📤</Text>
            <Text style={styles.featureText}>Compartilhamento de personagens</Text>
          </View>
        </View>
      </View>

      <View style={styles.techCard}>
        <Text style={styles.sectionTitle}>⚡ Tecnologias Utilizadas</Text>
        <View style={styles.techBadges}>
          <View style={styles.techBadge}>
            <Text style={styles.badgeText}>React Native</Text>
          </View>
          <View style={styles.techBadge}>
            <Text style={styles.badgeText}>React Navigation</Text>
          </View>
          <View style={styles.techBadge}>
            <Text style={styles.badgeText}>JavaScript ES6+</Text>
          </View>
          <View style={styles.techBadge}>
            <Text style={styles.badgeText}>REST APIs</Text>
          </View>
          <View style={styles.techBadge}>
            <Text style={styles.badgeText}>Fetch API</Text>
          </View>
          <View style={styles.techBadge}>
            <Text style={styles.badgeText}>Async/Await</Text>
          </View>
        </View>
      </View>

      <View style={styles.criteriaCard}>
        <Text style={styles.sectionTitle}>🎯 Critérios de Avaliação</Text>
        <View style={styles.criteriaList}>
          <View style={styles.criteriaItem}>
            <Text style={styles.criteriaScore}>Nota 10</Text>
            <Text style={styles.criteriaDesc}>Aplicativo rodando e consumindo ambas APIs ✅</Text>
          </View>
          <View style={styles.criteriaItem}>
            <Text style={styles.criteriaScore}>Nota 5</Text>
            <Text style={styles.criteriaDesc}>Aplicativo rodando e consumindo apenas uma API</Text>
          </View>
          <View style={styles.criteriaItem}>
            <Text style={styles.criteriaScore}>Nota 0</Text>
            <Text style={styles.criteriaDesc}>Aplicativo não roda e não consome nenhuma API</Text>
          </View>
        </View>
      </View>

      <View style={styles.fiapCard}>
        <Text style={styles.sectionTitle}>🎓 FIAP</Text>
        <Text style={styles.fiapText}>
          Faculdade de Informática e Administração Paulista - Este projeto foi desenvolvido como parte da disciplina de Desenvolvimento Mobile, demonstrando competências em:
        </Text>
        <View style={styles.competencies}>
          <Text style={styles.competencyItem}>• Desenvolvimento React Native</Text>
          <Text style={styles.competencyItem}>• Consumo de APIs REST</Text>
          <Text style={styles.competencyItem}>• Navegação entre telas</Text>
          <Text style={styles.competencyItem}>• Interface de usuário</Text>
          <Text style={styles.competencyItem}>• Autenticação de usuários</Text>
        </View>
      </View>

      <View style={styles.linksCard}>
        <Text style={styles.sectionTitle}>🔗 Links Úteis</Text>
        <TouchableOpacity 
          style={styles.linkButton} 
          onPress={() => openLink('https://developer.marvel.com/')}
        >
          <Text style={styles.linkText}>🦸 Marvel Developer Portal</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.linkButton} 
          onPress={() => openLink('https://reqres.in/')}
        >
          <Text style={styles.linkText}>🔐 Reqres API Documentation</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.linkButton} 
          onPress={() => openLink('https://reactnative.dev/')}
        >
          <Text style={styles.linkText}>⚛️ React Native Documentation</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Desenvolvido para FIAP - CheckPoint 3
        </Text>
        <Text style={styles.footerSubtext}>
          React Native + Marvel API + Reqres API
        </Text>
        <Text style={styles.footerYear}>
          2025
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
  header: {
    alignItems: 'center',
    marginBottom: 30,
    paddingVertical: 20,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: FIAP_COLORS.primary,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 16,
    color: FIAP_COLORS.text,
    marginTop: 5,
    fontWeight: '600',
  },
  version: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  projectCard: {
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
    lineHeight: 20,
    marginBottom: 20,
  },
  apiList: {
    gap: 15,
  },
  apiItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 15,
  },
  apiEmoji: {
    fontSize: 24,
    marginRight: 15,
    marginTop: 2,
  },
  apiContent: {
    flex: 1,
  },
  apiName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: FIAP_COLORS.primary,
    marginBottom: 4,
  },
  apiUrl: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  apiDesc: {
    fontSize: 14,
    color: FIAP_COLORS.text,
  },
  featuresCard: {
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
  featuresList: {
    gap: 12,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  featureText: {
    fontSize: 14,
    color: FIAP_COLORS.text,
    flex: 1,
  },
  techCard: {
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
  techBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  techBadge: {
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
  criteriaCard: {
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
  criteriaList: {
    gap: 12,
  },
  criteriaItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  criteriaScore: {
    fontSize: 14,
    fontWeight: 'bold',
    color: FIAP_COLORS.primary,
    minWidth: 60,
    marginRight: 12,
  },
  criteriaDesc: {
    fontSize: 14,
    color: FIAP_COLORS.text,
    flex: 1,
  },
  fiapCard: {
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
  fiapText: {
    fontSize: 14,
    color: FIAP_COLORS.text,
    lineHeight: 20,
    marginBottom: 15,
  },
  competencies: {
    gap: 8,
  },
  competencyItem: {
    fontSize: 14,
    color: FIAP_COLORS.text,
  },
  linksCard: {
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
  linkButton: {
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: FIAP_COLORS.primary,
  },
  linkText: {
    fontSize: 14,
    color: FIAP_COLORS.text,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: FIAP_COLORS.white,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  footerText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: FIAP_COLORS.text,
  },
  footerSubtext: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  footerYear: {
    fontSize: 12,
    color: FIAP_COLORS.primary,
    marginTop: 5,
    fontWeight: 'bold',
  },
});