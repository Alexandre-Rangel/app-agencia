#!/bin/bash
set -e

echo ""
echo "╔═══════════════════════════════════════════════════════════╗"
echo "║              BUILD LOCAL APK - EXPO APP                   ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""

# Verificando pré-requisitos
echo "[INFO] Verificando pré-requisitos para build local..."
if [ -z "$ANDROID_HOME" ]; then
  echo "[ERROR] ANDROID_HOME não configurada. Configure e tente novamente."
  exit 1
else
  echo "[SUCCESS] ANDROID_HOME encontrada: $ANDROID_HOME"
fi

# Garantir que está usando Node 18 (compatível com expo prebuild)
if command -v nvm &> /dev/null; then
  echo "[INFO] Alterando Node.js para versão 18 (recomendada)..."
  nvm use 18 || echo "[WARNING] Não foi possível trocar Node automaticamente. Verifique com 'nvm install 18'."
fi

# Limpando caches
echo "[INFO] Limpando caches..."
rm -rf node_modules package-lock.json yarn.lock
npm cache clean --force

# Instalando dependências
echo "[INFO] Instalando dependências..."
npm install --legacy-peer-deps

# Executando prebuild com o novo Expo CLI
echo "[INFO] Executando expo prebuild (aplicando plugins)..."
npx expo prebuild --non-interactive

# Iniciando build local com EAS
echo "[INFO] Iniciando build local do APK..."
eas build -p android --profile preview --local

echo "[SUCCESS] Build finalizado com sucesso!"
