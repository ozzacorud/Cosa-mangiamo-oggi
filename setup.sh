#!/bin/bash
# setup.sh - Script automatico per setup iniziale del progetto

set -e

echo "🍽️  Cosa Mangiamo Oggi - Setup Iniziale"
echo "======================================="
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js non trovato. Installa Node.js 18+ da https://nodejs.org"
    exit 1
fi

echo "✅ Node.js $(node -v) trovato"

# Check npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm non trovato"
    exit 1
fi

echo "✅ npm $(npm -v) trovato"
echo ""

# Install dependencies
echo "📦 Installazione dipendenze..."
npm install

echo ""
echo "✅ Dipendenze installate!"
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "📝 Creazione file .env..."
    cp .env.example .env
    echo "✅ File .env creato da .env.example"
    echo ""
    echo "⚠️  IMPORTANTE: Compila il file .env con le tue credenziali:"
    echo "   - SUPABASE_URL e SUPABASE_ANON_KEY"
    echo "   - HUGGINGFACE_API_KEY"
    echo "   - CLOUDINARY credentials"
    echo ""
else
    echo "✅ File .env già presente"
    echo ""
fi

# Check Expo CLI
if ! command -v expo &> /dev/null; then
    echo "📱 Installazione Expo CLI..."
    npm install -g expo-cli
    echo "✅ Expo CLI installato"
else
    echo "✅ Expo CLI già installato"
fi

echo ""
echo "🎉 Setup completato!"
echo ""
echo "📱 Prossimi passi:"
echo "   1. Modifica il file .env con le tue credenziali"
echo "   2. Esegui 'npm start' per avviare il server"
echo "   3. Scansiona il QR code con Expo Go sul telefono"
echo ""
echo "📚 Documentazione: README.md"
echo "🆘 Problemi? Apri una issue su GitHub"
echo ""
