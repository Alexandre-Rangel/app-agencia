# Guia de Build e Deployment - APK

Este documento explica como compilar e gerar o APK do aplicativo de gerenciamento de viagens.

## 📋 Pré-requisitos

### Para Build com EAS (Recomendado)
- Node.js 18 ou superior
- npm ou yarn
- Conta Expo (gratuita)
- Conexão com internet

### Para Build Local (Alternativo)
- Todos os itens acima
- Android Studio instalado
- Java JDK 11 ou superior
- Variável `ANDROID_HOME` configurada

## 🚀 Método 1: Build com EAS (Recomendado)

### Execução Automática
```bash
# Tornar o script executável
chmod +x build-apk.sh

# Executar o script
./build-apk.sh
```

### Execução Manual
```bash
# 1. Instalar CLI tools (se necessário)
npm install -g @expo/cli eas-cli

# 2. Fazer login no EAS
eas login

# 3. Configurar EAS Build (primeira vez)
eas build:configure

# 4. Iniciar build
eas build --platform android --profile preview

# 5. Baixar APK
# Acesse https://expo.dev/ ou use:
eas build:list
```

## 🔧 Método 2: Build Local

### Execução Automática
```bash
# Tornar o script executável
chmod +x build-local.sh

# Executar o script
./build-local.sh
```

### Execução Manual
```bash
# 1. Instalar dependências
npm install

# 2. Fazer prebuild
expo prebuild --platform android --clean

# 3. Build Android
cd android
./gradlew assembleRelease

# 4. APK estará em: android/app/build/outputs/apk/release/
```

## ⚙️ Configurações

### eas.json
```json
{
  "build": {
    "preview": {
      "distribution": "internal",
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "android": {
        "buildType": "aab"
      }
    }
  }
}
```

### Perfis de Build
- **development**: Para desenvolvimento com Expo Go
- **preview**: Gera APK para teste interno
- **production**: Gera AAB para Google Play Store

## 📱 Instalação do APK

1. **Download**: Baixe o APK do EAS ou da pasta local
2. **Transferir**: Envie para o dispositivo Android
3. **Instalar**: 
   - Habilite "Fontes desconhecidas" nas configurações
   - Toque no arquivo APK para instalar

## 🔍 Troubleshooting

### Problemas Comuns

**"Expo CLI não encontrado"**
```bash
npm install -g @expo/cli
```

**"EAS CLI não encontrado"**
```bash
npm install -g eas-cli
```

**"ANDROID_HOME não definida"** (Build local)
```bash
# No ~/.bashrc ou ~/.zshrc:
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

**"Build falhou"**
- Verifique logs no terminal
- Limpe cache: `expo r -c`
- Reinstale dependências: `rm -rf node_modules && npm install`

### Logs e Debug
```bash
# Ver builds anteriores
eas build:list

# Cancelar build em andamento
eas build:cancel

# Logs detalhados
eas build --platform android --profile preview --clear-cache
```

## 📚 Recursos Úteis

- [Documentação EAS Build](https://docs.expo.dev/build/setup/)
- [Guia de Build Local](https://docs.expo.dev/guides/local-app-development/)
- [Troubleshooting](https://docs.expo.dev/build-reference/troubleshooting/)
- [Perfis de Build](https://docs.expo.dev/build/eas-json/)

## 🎯 Próximos Passos

1. **Teste**: Instale e teste o APK em dispositivos reais
2. **Distribute**: Compartilhe com testadores beta
3. **Publique**: Prepare para Google Play Store (AAB)
4. **Monitore**: Configure crash reporting e analytics

---

**Nota**: O build via EAS é gratuito com limites mensais. Para builds ilimitados, considere plano pago ou build local.