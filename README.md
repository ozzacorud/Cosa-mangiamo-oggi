# Cosa Mangiamo Oggi 🍽️

App mobile iOS/Android per gestione dispensa, lista della spesa e ricette personalizzate con AI.

## 🚀 Quick Start

### Prerequisiti

- Node.js 18+ installato
- Account Expo (gratuito)
- Smartphone con Expo Go app installata

### Setup Locale

```bash
# 1. Installa dipendenze
npm install

# 2. Crea file .env (copia da .env.example)
cp .env.example .env

# 3. Compila con le tue credenziali:
# - SUPABASE_URL e SUPABASE_ANON_KEY (da https://supabase.com)
# - HUGGINGFACE_API_KEY (da https://huggingface.co)
# - CLOUDINARY_* (da https://cloudinary.com)

# 4. Avvia development server
npm start

# 5. Scansiona QR code con Expo Go sul telefono
```

## 📱 Installazione su Device

### iOS (con Expo Go)

1. Installa **Expo Go** dall'App Store
2. Esegui `npm start` nel terminale
3. Scansiona il QR code con la fotocamera iPhone
4. L'app si aprirà in Expo Go

### Android (con Expo Go)

1. Installa **Expo Go** da Google Play
2. Esegui `npm start` nel terminale
3. Scansiona il QR code con l'app Expo Go
4. L'app si aprirà automaticamente

### Build Standalone (EAS)

```bash
# Installa EAS CLI
npm install -g eas-cli

# Login Expo
eas login

# Configure build
eas build:configure

# Build iOS (Development)
eas build --platform ios --profile development

# Build Android APK (per test diretto)
eas build --platform android --profile preview

# Build Production
eas build --platform all --profile production
```

## 🗂️ Struttura Progetto

```
cosa-mangiamo-oggi/
├── app/
│   ├── components/          # Componenti riutilizzabili
│   │   ├── CategoryIcon.tsx
│   │   └── EmptyState.tsx
│   ├── screens/             # Schermate principali
│   │   ├── HomeScreen.tsx
│   │   ├── PantryScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── navigation/          # Configurazione navigazione
│   │   └── MainTabNavigator.tsx
│   ├── services/            # Servizi esterni (API, DB)
│   │   └── supabase.ts
│   ├── hooks/               # Custom hooks React
│   │   └── usePantry.ts
│   ├── store/               # State management (Zustand)
│   │   └── authStore.ts
│   ├── theme/               # Design tokens e stili
│   │   └── tokens.ts
│   └── constants/           # Costanti app
│       └── categories.ts
├── assets/                  # Immagini, icone, fonts
├── App.tsx                  # Entry point
├── app.json                 # Config Expo
├── package.json
└── tsconfig.json
```

## 🔧 Configurazione Servizi

### 1. Supabase (Backend & Database)

1. Vai su https://supabase.com/dashboard
2. Crea nuovo progetto "cosa-mangiamo-oggi"
3. Vai su **Settings → API**
4. Copia `URL` e `anon key` nel `.env`
5. Esegui migrations SQL (vedi `/supabase/migrations/`)

### 2. Hugging Face (AI Ricette)

1. Registrati su https://huggingface.co
2. Vai su **Settings → Access Tokens**
3. Crea token con permessi `read`
4. Copia nel `.env` come `HUGGINGFACE_API_KEY`

### 3. Cloudinary (Storage Immagini)

1. Registrati su https://cloudinary.com
2. Dashboard → Copia `Cloud name`, `API Key`, `API Secret`
3. Aggiungi al `.env`

## 🗄️ Database Setup

### Schema Supabase

Esegui nella SQL Editor di Supabase:

```sql
-- Vedi file completo in /supabase/migrations/001_initial_schema.sql

-- Tabelle principali:
-- 1. profiles (utenti)
-- 2. family_groups (gruppi famiglia)
-- 3. pantry_items (dispensa)
-- 4. shopping_items (lista spesa)
-- 5. recipes (ricette)
-- 6. cooking_sessions (cronologia)
```

### Row Level Security (RLS)

Abilita RLS per tutte le tabelle:

```sql
ALTER TABLE pantry_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE shopping_items ENABLE ROW LEVEL SECURITY;
-- etc...

-- Policy esempio per pantry_items:
CREATE POLICY "Users can view own group items"
ON pantry_items FOR SELECT
USING (
  group_id IN (
    SELECT group_id FROM group_members WHERE user_id = auth.uid()
  )
);
```

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm test -- --watch

# Test coverage
npm test -- --coverage
```

## 📦 Build & Deploy

### Development Build

```bash
# iOS Simulator (solo macOS)
npm run ios

# Android Emulator
npm run android

# Expo Go (qualsiasi device)
npm start
```

### Production Build

```bash
# Build iOS IPA per App Store
eas build --platform ios --profile production

# Build Android AAB per Google Play
eas build --platform android --profile production

# Submit automatico agli stores
eas submit --platform ios
eas submit --platform android
```

## 🔐 Environment Variables

Variabili richieste nel `.env`:

| Variabile | Descrizione | Dove ottenerla |
|-----------|-------------|----------------|
| `SUPABASE_URL` | URL progetto Supabase | Dashboard Supabase → Settings → API |
| `SUPABASE_ANON_KEY` | Chiave pubblica Supabase | Dashboard Supabase → Settings → API |
| `HUGGINGFACE_API_KEY` | Token API Hugging Face | huggingface.co → Settings → Tokens |
| `CLOUDINARY_CLOUD_NAME` | Nome cloud Cloudinary | Dashboard Cloudinary |
| `CLOUDINARY_API_KEY` | API key Cloudinary | Dashboard Cloudinary |
| `CLOUDINARY_API_SECRET` | API secret Cloudinary | Dashboard Cloudinary |

## 📱 Features Implementate

### ✅ Versione 1.0 (Attuale)

- [x] Autenticazione con Supabase
- [x] Home con suggerimenti giornalieri
- [x] Dispensa categorizzata
- [x] Lista della spesa
- [x] Profilo utente
- [x] Design system completo
- [x] Navigazione bottom tabs

### 🚧 In Sviluppo

- [ ] Scanner codice a barre
- [ ] Ricette dettagliate
- [ ] Modalità cooking step-by-step
- [ ] Sincronizzazione real-time
- [ ] Notifiche push
- [ ] Cronologia e statistiche

### 🎯 Roadmap Futura

- [ ] AI generazione ricette personalizzate
- [ ] Confronto prezzi supermercati
- [ ] Meal planning settimanale
- [ ] Widget iOS/Android
- [ ] Integrazione Apple Health / Google Fit

## 🤝 Contribuire

1. Fork del repository
2. Crea feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit modifiche (`git commit -m 'Add AmazingFeature'`)
4. Push al branch (`git push origin feature/AmazingFeature`)
5. Apri Pull Request

## 📄 Licenza

Questo progetto è distribuito sotto licenza MIT. Vedi file `LICENSE` per dettagli.

## 🆘 Supporto

- **Issues**: https://github.com/yourusername/cosa-mangiamo-oggi/issues
- **Discussions**: https://github.com/yourusername/cosa-mangiamo-oggi/discussions
- **Email**: support@cosamangiamooggi.app

## 🙏 Credits

- **UI Design**: Ispirato a Apple Human Interface Guidelines
- **Icons**: Material Community Icons
- **Fonts**: Sistema nativo iOS/Android
- **Backend**: Supabase
- **AI**: Hugging Face Transformers

---

Made with ❤️ and 🍕 in Italy
