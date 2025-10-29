# 🎓 EduNav - React Native Navigation Demo

[![React Native](https://img.shields.io/badge/React%20Native-0.72.6-blue.svg)](https://reactnative.dev/)
[![React Navigation](https://img.shields.io/badge/React%20Navigation-v6-purple.svg)](https://reactnavigation.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Um aplicativo educacional completo demonstrando os **três principais tipos de navegação** em React Native através de um caso de uso prático: uma plataforma de cursos online.

## 🎯 Objetivo do Projeto

Este projeto foi desenvolvido para demonstrar na prática:
- **Stack Navigation**: Navegação hierárquica (Cursos → Detalhes → Aula)
- **Tab Navigation**: Navegação principal por abas (Início, Cursos, Buscar, Perfil)
- **Drawer Navigation**: Menu lateral para funcionalidades secundárias

## � Funcionalidades

### Navegação Principal
- 🏠 **Tela Inicial**: Apresentação e demonstração dos tipos de navegação
- 📚 **Cursos**: Lista de cursos disponíveis com navegação para detalhes
- 🔍 **Buscar**: Sistema de pesquisa de conteúdos
- 👤 **Perfil**: Informações do usuário e estatísticas

### Stack Navigation
- 📚 **Lista de Cursos** → 📖 **Detalhes** → 🎥 **Aula**
- Navegação hierárquica com botões de voltar
- Passagem de parâmetros entre telas

### Drawer Navigation  
- ⭐ **Favoritos**: Cursos salvos pelo usuário
- ⚙️ **Configurações**: Preferências do aplicativo
- ℹ️ **Sobre**: Informações detalhadas do projeto

## 🛠️ Tecnologias Utilizadas

- **React Native** 0.72.6
- **React Navigation** v6
  - `@react-navigation/native`
  - `@react-navigation/stack`
  - `@react-navigation/bottom-tabs`
  - `@react-navigation/drawer`
- **React Native Screens**
- **React Native Gesture Handler**
- **React Native Vector Icons**

## ⚡ Instalação e Execução

### Pré-requisitos
- Node.js (v16 ou superior)
- React Native CLI
- Android Studio (para Android)
- Xcode (para iOS - macOS apenas)

### 1. Clone o repositório
```bash
git clone https://github.com/Krassoo/EduNav.git
cd EduNav
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Execute o projeto

#### Android
```bash
# Inicie o Metro Bundler
npx react-native start

# Em outro terminal, execute no Android
npx react-native run-android
```

#### iOS (macOS apenas)
```bash
# Instale dependências do iOS
cd ios && pod install && cd ..

# Execute no iOS
npx react-native run-ios
```

#### Demo Web
Para ver uma simulação do aplicativo em funcionamento:
```bash
# Inicie o servidor web da demo
cd web
npx serve -s . -p 3000

# Acesse: http://localhost:3000
```

## 📁 Estrutura do Projeto

```
edunav-react-native/
├── src/
│   ├── screens/           # 9 telas do aplicativo
│   │   ├── HomeScreen.js          # 🏠 Tela inicial
│   │   ├── CoursesScreen.js       # 📚 Lista de cursos
│   │   ├── CourseDetailScreen.js  # 📖 Detalhes do curso
│   │   ├── LessonScreen.js        # 🎥 Tela da aula
│   │   ├── SearchScreen.js        # 🔍 Busca
│   │   ├── ProfileScreen.js       # 👤 Perfil
│   │   ├── FavoritesScreen.js     # ⭐ Favoritos
│   │   ├── SettingsScreen.js      # ⚙️ Configurações
│   │   └── AboutScreen.js         # ℹ️ Sobre
│   └── components/        # Componentes reutilizáveis
├── web/                   # Demo web interativa
├── android/              # Configurações Android
├── ios/                  # Configurações iOS
├── App.js                # Configuração principal da navegação
├── README.md             # Este arquivo
├── RELATORIO.md          # Relatório acadêmico detalhado
└── SETUP.md              # Guia de configuração do ambiente
```

## 🎨 Componentes Obrigatórios Utilizados

Todos os componentes React Native obrigatórios foram implementados:

- ✅ **View**: Containers e layout
- ✅ **ScrollView**: Listas roláveis
- ✅ **Text**: Textos e títulos
- ✅ **Button**: Botões de ação
- ✅ **Image**: Ícones e imagens
- ✅ **StyleSheet**: Estilização
- ✅ **TouchableOpacity**: Botões customizados
- ✅ **TextInput**: Campos de entrada
- ✅ **Alert**: Notificações do sistema

## 📋 Tipos de Navegação Implementados

### 1. 📱 Tab Navigation
- **Localização**: Barra inferior
- **Telas**: Início, Cursos, Buscar, Perfil
- **Vantagem**: Acesso rápido às seções principais
- **Uso**: Navegação entre funcionalidades primárias

### 2. 📚 Stack Navigation  
- **Localização**: Dentro da aba "Cursos"
- **Fluxo**: Cursos → Detalhes → Aula
- **Vantagem**: Navegação hierárquica intuitiva
- **Uso**: Aprofundamento em conteúdo específico

### 3. ☰ Drawer Navigation
- **Localização**: Menu lateral esquerdo
- **Telas**: Favoritos, Configurações, Sobre
- **Vantagem**: Economia de espaço na interface
- **Uso**: Funcionalidades secundárias e configurações

## 🔧 Configuração do Ambiente

Consulte o arquivo [SETUP.md](SETUP.md) para instruções detalhadas de configuração do ambiente de desenvolvimento.

## 📖 Relatório Acadêmico

O arquivo [RELATORIO.md](RELATORIO.md) contém a análise completa dos tipos de navegação, incluindo:
- Comparativo técnico detalhado
- Vantagens e desvantagens de cada tipo
- Casos de uso recomendados
- Implementação prática

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

**Daniel (Krassoo)**
- GitHub: [@Krassoo](https://github.com/Krassoo)
- Email: daniwahbakrasil@gmail.com

## 🙏 Agradecimentos

- Documentação oficial do React Navigation
- Comunidade React Native
- Exemplos e tutoriais da comunidade

---

⭐ **Se este projeto te ajudou, deixe uma estrela!** ⭐