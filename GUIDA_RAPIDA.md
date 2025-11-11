# 🚀 GUIDA RAPIDA - Primi 15 Minuti

## Step 1: Setup Account (5 minuti)

### Supabase
1. Vai su https://supabase.com
2. Click "Start your project" → Sign up con GitHub
3. New project:
   - Nome: `cosa-mangiamo-oggi`
   - Database password: (genera una forte)
   - Regione: `Europe West (Ireland)`
4. Attendi 2 minuti per provisioning
5. Vai su Settings → API
6. Copia `Project URL` e `anon public` key

### Hugging Face
1. Vai su https://huggingface.co/join
2. Registrati con email
3. Settings → Access Tokens → New token
4. Nome: `cosa-mangiamo-oggi`
5. Role: `read`
6. Copia token

### Cloudinary
1. Vai su https://cloudinary.com/users/register_free
2. Registrati con email
3. Dashboard: copia `Cloud name`, `API Key`, `API Secret`

## Step 2: Setup Locale (3 minuti)

```bash
# 1. Scarica il progetto
# (Se su GitHub: git clone ...)
# (Se su CodeSandbox: import repository)

# 2. Installa dipendenze
npm install

# 3. Crea file .env
cp .env.example .env

# 4. Apri .env e incolla le credenziali salvate prima
nano .env  # o usa un editor di testo
```

Esempio `.env` compilato:
```
SUPABASE_URL=https://abcdefgh.supabase.co
SUPABASE_ANON_KEY=eyJhbGc...lungo_token
HUGGINGFACE_API_KEY=hf_abcd...
CLOUDINARY_CLOUD_NAME=dmycloud
CLOUDINARY_API_KEY=123456789
CLOUDINARY_API_SECRET=abc-def
```

## Step 3: Database Setup (5 minuti)

1. Torna su Supabase Dashboard
2. Click su SQL Editor (menu laterale)
3. New query
4. Copia TUTTO il contenuto di `supabase/migrations/001_initial_schema.sql`
5. Incolla nell'editor
6. Click "Run" (o Ctrl+Enter)
7. Attendi ~10 secondi
8. Dovresti vedere "Success. No rows returned"

## Step 4: Primo Avvio (2 minuti)

```bash
# Avvia il server di sviluppo
npm start

# Si aprirà Metro Bundler con un QR code
```

**Su Smartphone:**
1. Installa **Expo Go** (App Store o Google Play)
2. iOS: apri Fotocamera e inquadra QR code
3. Android: apri Expo Go e tap "Scan QR code"
4. L'app si caricherà in ~20 secondi

**Su Emulatore:**
```bash
# iOS (solo macOS)
npm run ios

# Android
npm run android
```

## ✅ Checklist Verifica

- [ ] App si apre in Expo Go
- [ ] Vedi schermata Home
- [ ] Bottom tabs (Home, Dispensa, Profilo) funzionano
- [ ] Nessun errore nella console

## 🔥 Troubleshooting Rapido

**Errore: "Unable to resolve module"**
```bash
rm -rf node_modules
npm install
npm start --clear
```

**QR code non funziona**
- Assicurati che telefono e PC siano sulla stessa WiFi
- Prova a usare "Tunnel" invece di "LAN" in Expo

**Supabase connection error**
- Verifica che URL e key siano corretti in `.env`
- Riavvia Metro Bundler: Ctrl+C poi `npm start`

**Expo Go non si connette**
- Aggiorna Expo Go all'ultima versione
- Prova in modalità Tunnel: `expo start --tunnel`

## 📱 Testing su Device Fisico (Consigliato)

**Vantaggi vs Emulatore:**
- ✅ Più veloce (no overhead virtualizzazione)
- ✅ Sensori reali (camera, GPS, accelerometro)
- ✅ Performance realistiche
- ✅ Funziona su Windows/Linux/macOS

## 🎯 Cosa Fare Dopo

1. **Esplora il codice:**
   - `app/screens/HomeScreen.tsx` - Schermata principale
   - `app/components/` - Componenti riutilizzabili
   - `app/theme/tokens.ts` - Design system

2. **Modifica qualcosa:**
   - Cambia il testo di benvenuto in HomeScreen
   - Salva il file → l'app si aggiorna automaticamente!

3. **Aggiungi dati demo:**
   - Vai alla Dispensa
   - Click sul pulsante "+"
   - Aggiungi qualche prodotto

4. **Next steps:**
   - Leggi `README.md` per features complete
   - Vedi roadmap in fondo al file principale di documentazione

## 📚 Risorse Utili

- **Expo Docs**: https://docs.expo.dev
- **React Native**: https://reactnative.dev
- **Supabase Docs**: https://supabase.com/docs
- **Design Reference**: Apple HIG

## 💡 Pro Tips

1. **Hot Reload**: Salva un file e vedi le modifiche istantanee
2. **Shake to Debug**: Scuoti il telefono per aprire Dev Menu
3. **Logs**: Premi `j` nel terminale per aprire Chrome DevTools
4. **Reload**: Premi `r` nel terminale per reload completo

---

**Tempo totale setup: ~15 minuti** ⏱️

Fatto? Sei pronto per sviluppare! 🎉
