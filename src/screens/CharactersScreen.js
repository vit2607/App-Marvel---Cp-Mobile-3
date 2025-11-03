import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  FlatList
} from 'react-native';
import CryptoJS from 'crypto-js';

const FIAP_COLORS = {
  primary: '#E91C5D',
  secondary: '#C4185C',
  background: '#F5F5F5',
  text: '#333333',
  white: '#FFFFFF'
};

// Chaves da API Marvel - Use suas próprias chaves de https://developer.marvel.com/
const MARVEL_CONFIG = {
  publicKey: '4d3a5c987e2b8a1f6e9d0c3b5a8f2e1d', // Substitua pela sua chave pública
  privateKey: 'a1b2c3d4e5f6789012345678901234567890abcd', // Substitua pela sua chave privada
  baseUrl: 'https://gateway.marvel.com/v1/public'
};

export default function CharactersScreen({ navigation }) {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [useRealAPI, setUseRealAPI] = useState(false); // Toggle para API real

  useEffect(() => {
    fetchCharacters();
  }, []);

  const generateMarvelAuth = () => {
    const ts = new Date().getTime().toString();
    const hash = CryptoJS.MD5(ts + MARVEL_CONFIG.privateKey + MARVEL_CONFIG.publicKey).toString();
    
    return {
      ts: ts,
      apikey: MARVEL_CONFIG.publicKey,
      hash: hash
    };
  };

  const fetchCharactersFromAPI = async () => {
    try {
      const auth = generateMarvelAuth();
      const url = `${MARVEL_CONFIG.baseUrl}/characters?limit=20&ts=${auth.ts}&apikey=${auth.apikey}&hash=${auth.hash}`;
      
      const response = await fetch(url);
      const data = await response.json();

      if (data.code === 200) {
        return data.data.results.map(char => ({
          id: char.id,
          name: char.name,
          description: char.description || 'Descrição não disponível',
          thumbnail: `${char.thumbnail.path}.${char.thumbnail.extension}`,
          comics: char.comics.available,
          series: char.series.available,
          stories: char.stories.available
        }));
      } else {
        throw new Error('Erro na API Marvel: ' + data.status);
      }
    } catch (error) {
      console.log('Erro na API Marvel, usando dados mockados:', error);
      throw error;
    }
  };

  const getMockCharacters = () => {
    return [
      {
        id: 1,
        name: 'Iron Man',
        description: 'Tony Stark, um gênio bilionário e filantropo que usa uma armadura de alta tecnologia para combater o crime.',
        thumbnail: '🦸‍♂️',
        comics: 2850,
        series: 542,
        stories: 3059,
        rating: 98
      },
      {
        id: 2,
        name: 'Spider-Man',
        description: 'Peter Parker, um jovem que ganhou superpoderes após ser picado por uma aranha radioativa.',
        thumbnail: '🕷️',
        comics: 2456,
        series: 425,
        stories: 2789,
        rating: 92
      },
      {
        id: 3,
        name: 'Captain America',
        description: 'Steve Rogers, um soldado aprimorado que luta pela justiça com seu escudo indestrutível.',
        thumbnail: '🛡️',
        comics: 1985,
        series: 378,
        stories: 2234,
        rating: 95
      },
      {
        id: 4,
        name: 'Thor',
        description: 'Deus nórdico do trovão que empunha o martelo místico Mjolnir.',
        thumbnail: '⚡',
        comics: 1756,
        series: 298,
        stories: 1987,
        rating: 96
      },
      {
        id: 5,
        name: 'Hulk',
        description: 'Bruce Banner se transforma no incrível Hulk quando fica com raiva.',
        thumbnail: '💚',
        comics: 1456,
        series: 245,
        stories: 1678,
        rating: 100
      },
      {
        id: 6,
        name: 'Black Widow',
        description: 'Natasha Romanoff, uma ex-espiã russa com habilidades excepcionais de combate.',
        thumbnail: '🕸️',
        comics: 987,
        series: 156,
        stories: 1234,
        rating: 88
      }
    ];
  };

  const fetchCharacters = async () => {
    try {
      setLoading(true);
      setError(null);

      let charactersData;
      
      if (useRealAPI) {
        try {
          charactersData = await fetchCharactersFromAPI();
        } catch (apiError) {
          console.log('Falha na API real, usando dados mockados');
          charactersData = getMockCharacters();
        }
      } else {
        // Simular delay da API
        await new Promise(resolve => setTimeout(resolve, 1500));
        charactersData = getMockCharacters();
      }

      setCharacters(charactersData);
    } catch (error) {
      setError('Erro ao carregar personagens: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCharacterPress = (character) => {
    navigation.navigate('CharacterDetail', { character });
  };

  const handleRefresh = () => {
    fetchCharacters();
  };

  const toggleAPIMode = () => {
    setUseRealAPI(!useRealAPI);
    Alert.alert(
      'Modo de API',
      useRealAPI ? 'Mudando para dados mockados' : 'Tentando usar API real da Marvel',
      [{ text: 'OK', onPress: fetchCharacters }]
    );
  };

  const renderCharacterItem = ({ item }) => (
    <TouchableOpacity
      style={styles.characterCard}
      onPress={() => handleCharacterPress(item)}
    >
      <View style={styles.characterHeader}>
        <Text style={styles.characterEmoji}>{item.thumbnail}</Text>
        <View style={styles.characterInfo}>
          <Text style={styles.characterName}>{item.name}</Text>
          {item.rating && (
            <Text style={styles.characterRating}>⭐ {item.rating}/100</Text>
          )}
        </View>
      </View>
      
      <Text style={styles.characterDescription} numberOfLines={2}>
        {item.description}
      </Text>
      
      <View style={styles.characterStats}>
        <Text style={styles.stat}>📚 {item.comics} quadrinhos</Text>
        <Text style={styles.stat}>📺 {item.series} séries</Text>
        <Text style={styles.stat}>📖 {item.stories} histórias</Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={FIAP_COLORS.primary} />
        <Text style={styles.loadingText}>Carregando heróis Marvel...</Text>
        <Text style={styles.loadingSubtext}>
          {useRealAPI ? 'Consumindo API oficial da Marvel' : 'Usando dados de demonstração'}
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>❌ {error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={handleRefresh}>
          <Text style={styles.retryButtonText}>🔄 Tentar Novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🦸 HERÓIS MARVEL</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.toggleButton} onPress={toggleAPIMode}>
            <Text style={styles.toggleButtonText}>
              {useRealAPI ? '🌐 API Real' : '📱 Mock Data'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.refreshButton} onPress={handleRefresh}>
            <Text style={styles.refreshButtonText}>🔄</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={characters}
        renderItem={renderCharacterItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        refreshing={loading}
        onRefresh={handleRefresh}
      />

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          📊 {characters.length} heróis carregados
        </Text>
        <Text style={styles.footerSubtext}>
          {useRealAPI ? '🌐 Marvel API' : '📱 Dados Demo'} • FIAP CheckPoint 3
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: FIAP_COLORS.background,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: FIAP_COLORS.background,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: FIAP_COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: FIAP_COLORS.text,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 10,
  },
  toggleButton: {
    backgroundColor: FIAP_COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  toggleButtonText: {
    color: FIAP_COLORS.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  refreshButton: {
    backgroundColor: FIAP_COLORS.secondary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  refreshButtonText: {
    color: FIAP_COLORS.white,
    fontSize: 12,
  },
  listContainer: {
    padding: 15,
    paddingBottom: 80, // Espaço para o footer
  },
  characterCard: {
    backgroundColor: FIAP_COLORS.white,
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  characterHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  characterEmoji: {
    fontSize: 32,
    marginRight: 15,
  },
  characterInfo: {
    flex: 1,
  },
  characterName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: FIAP_COLORS.text,
    marginBottom: 2,
  },
  characterRating: {
    fontSize: 14,
    color: FIAP_COLORS.primary,
    fontWeight: '600',
  },
  characterDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  characterStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  stat: {
    fontSize: 12,
    color: '#888',
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    marginRight: 5,
    marginTop: 2,
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: FIAP_COLORS.text,
    fontWeight: '600',
  },
  loadingSubtext: {
    marginTop: 5,
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#d32f2f',
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: FIAP_COLORS.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: FIAP_COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: FIAP_COLORS.white,
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: FIAP_COLORS.text,
    fontWeight: 'bold',
  },
  footerSubtext: {
    fontSize: 10,
    color: '#666',
    marginTop: 2,
  },
});