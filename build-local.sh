#!/bin/bash

# Script para build local APK (alternativo ao EAS Build)
# Para casos onde o EAS Build não está disponível

set -e

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

print_message() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

echo -e "${BLUE}"
echo "╔═══════════════════════════════════════════════════════════╗"
echo "║              BUILD LOCAL APK - EXPO APP                   ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo -e "${NC}"

# Verificar pré-requisitos
print_message "Verificando pré-requisitos para build local..."

# Verificar se Android Studio/SDK está instalado
if [ -z "$ANDROID_HOME" ]; then
    print_error "ANDROID_HOME não está definida. Instale Android Studio e configure ANDROID_HOME."
    print_message "Guia: https://docs.expo.dev/guides/local-app-development/"
    exit 1
fi

print_success "ANDROID_HOME encontrada: $ANDROID_HOME"

# Verificar Java
if ! command -v java &> /dev/null; then
    print_error "Java não está instalado. Instale Java JDK 11 ou superior."
    exit 1
fi

# Instalar dependências
print_message "Instalando dependências..."
npm install

# Fazer prebuild (gerar pasta android)
print_message "Executando expo prebuild..."
expo prebuild --platform android --clean

if [ $? -ne 0 ]; then
    print_error "Falha no prebuild"
    exit 1
fi

# Build local
print_message "Iniciando build local do APK..."
print_message "Isso pode levar vários minutos..."

cd android
./gradlew assembleRelease

if [ $? -eq 0 ]; then
    print_success "Build local concluído!"
    
    # Encontrar APK gerado
    APK_PATH=$(find . -name "*.apk" -type f | grep -E "(release|Release)" | head -1)
    
    if [ -n "$APK_PATH" ]; then
        print_success "APK encontrado em: $APK_PATH"
        
        # Copiar APK para pasta raiz
        cp "$APK_PATH" "../app-release.apk"
        print_success "APK copiado para: app-release.apk"
    else
        print_warning "APK não encontrado automaticamente. Verifique a pasta android/app/build/outputs/apk/"
    fi
    
    cd ..
    
    echo -e "${GREEN}"
    echo "╔═══════════════════════════════════════════════════════════╗"
    echo "║                BUILD LOCAL CONCLUÍDO!                     ║"
    echo "║            APK disponível: app-release.apk                ║"
    echo "╚═══════════════════════════════════════════════════════════╝"
    echo -e "${NC}"
    
else
    print_error "Falha no build local"
    cd ..
    exit 1
fi