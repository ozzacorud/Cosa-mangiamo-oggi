# 📦 Sviluppo su CodeSandbox - Guida Completa

## 🎯 Perché CodeSandbox?

- ✅ **Zero installazioni locali** - Tutto nel browser
- ✅ **Collaborazione live** - Condividi link e lavora in team
- ✅ **Anteprima mobile** - QR code integrato per test su device
- ✅ **Gratis** - Tier free completo per progetti personali

## 🚀 Setup Iniziale

### 1. Importa il Progetto

**Opzione A: Da GitHub**
1. Vai su https://codesandbox.io
2. Click "Import from GitHub"
3. Paste URL repository: `https://github.com/yourusername/cosa-mangiamo-oggi`
4. Click "Import"

**Opzione B: Da File Locali**
1. Vai su https://codesandbox.io
2. Click "Create Sandbox"
3. Scegli template "Blank"
4. Drag & drop la cartella del progetto
5. CodeSandbox riconoscerà automaticamente package.json

### 2. Configura Environment Variables

1. Click sull'icona ⚙️ (Settings) nella sidebar sinistra
2. Vai su "Env Variables"
3. Aggiungi le seguenti variabili:

```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=eyJ...
HUGGINGFACE_API_KEY=hf_...
CLOUDINARY_CLOUD_NAME=your_cloud
CLOUDINARY_API_KEY=123456
CLOUDINARY_API_SECRET=abc-def
```

4. Click "Save"

### 3. Installa Dipendenze

CodeSandbox installa automaticamente le dipendenze da package.json.

Se non parte automaticamente:
1. Apri Terminal (pulsante in basso)
2. Esegui: `npm install`

### 4. Avvia il Server

Il server Expo parte automaticamente. Vedrai nella preview:

```
Metro waiting on exp://192.168.x.x:19000
```

## 📱 Test su Smartphone

### Metodo 1: QR Code (Più Semplice)

1. Nella preview di CodeSandbox, cerca il QR code
2. Installa **Expo Go** sul telefono
3. Scansiona il QR code
4. L'app si carica in Expo Go

**Importante**: Telefono e PC devono essere sulla stessa WiFi.

### Metodo 2: Tunnel (Se WiFi diverso)

1. Nel terminal di CodeSandbox:
```bash
npx expo start --tunnel
```

2. Attendi ~30 secondi
3. Scansiona il nuovo QR code con Expo Go
4. Funziona anche con WiFi diverso!

### Metodo 3: Link Diretto

1. Expo genera un link tipo: `exp://u.expo.dev/...`
2. Copia il link
3. Invialo a te stesso (WhatsApp/Email)
4. Apri il link sul telefono → si apre Expo Go

## 🛠️ Workflow Sviluppo

### Live Editing

1. Modifica un file (es. `HomeScreen.tsx`)
2. Salva (Ctrl+S o Cmd+S)
3. L'app si aggiorna automaticamente sul telefono! 🎉

### Hot Reload

Fast Refresh è abilitato di default:
- Modifiche UI: refresh istantaneo
- Modifiche logica: reload automatico dello screen

### Debug

**Console Logs:**
1. Aggiungi `console.log('test')` nel codice
2. Apri Developer Tools in CodeSandbox (F12)
3. Tab "Console" mostra i logs

**React DevTools:**
1. Nel terminal: `npx expo start`
2. Premi `j` per aprire debugger
3. Si apre Chrome con React DevTools

### Collaborazione

**Condividi il Sandbox:**
1. Click su "Share" in alto a destra
2. Copia link
3. Chi apre il link può:
   - Vedere il codice
   - Eseguire la preview
   - Forkare per modifiche proprie

**Live Collaboration:**
1. Abilita "Live" mode
2. Condividi link
3. Vedi cursori collaboratori in tempo reale!

## 📂 Struttura File su CodeSandbox

```
/
├── app/
│   ├── components/
│   ├── screens/
│   ├── navigation/
│   └── ...
├── assets/
├── node_modules/ (auto-generata)
├── .expo/ (auto-generata)
├── App.tsx
├── package.json
└── ...
```

**File Ignorati:**
- `.env` - Usa Env Variables di CodeSandbox
- `node_modules/` - Gestito automaticamente
- `.expo/` - Cache di Expo

## 🔧 Comandi Utili

Nel terminal di CodeSandbox:

```bash
# Reinstalla dipendenze
npm install

# Clear cache e restart
npm start --clear

# Open iOS simulator (se su macOS)
npm run ios

# Open Android emulator
npm run android

# Run in tunnel mode
npx expo start --tunnel

# Check per errori TypeScript
npx tsc --noEmit

# Lint codice
npm run lint
```

## 🐛 Troubleshooting Specifico CodeSandbox

### "Module not found"

```bash
# Terminal CodeSandbox:
rm -rf node_modules
npm install
npm start --clear
```

### Preview non carica

1. Refresh browser (F5)
2. Click su "Restart Sandbox" (icona in alto)
3. Clear browser cache

### QR Code non appare

1. Verifica che Expo server sia partito (vedi terminal)
2. Riavvia: Ctrl+C poi `npm start`
3. Usa modalità tunnel se persiste

### Expo Go non si connette

1. Verifica WiFi (telefono e PC stessa rete)
2. Usa tunnel mode: `npx expo start --tunnel`
3. Disabilita VPN se attiva

### Modifiche non si riflettono

1. Salva il file (Ctrl+S)
2. Se non basta: shake del telefono → "Reload"
3. Ultimo tentativo: Restart Metro Bundler

## 💾 Sincronizzazione con GitHub

CodeSandbox può sincronizzare automaticamente:

1. Click Git icon (sidebar sinistra)
2. "Connect to GitHub"
3. Autorizza CodeSandbox
4. Scegli repository esistente o creane uno nuovo
5. Ogni modifica viene committata automaticamente!

**Branching:**
- Crea branch da interfaccia Git
- Merge via Pull Request su GitHub
- Sincronizzazione bidirezionale

## 🎨 Customizzazioni CodeSandbox

### Tema Editor

1. Settings → Preferences → Theme
2. Scegli tra: VSCode Dark, Light, GitHub Dark, ecc.

### Keybindings

1. Settings → Preferences → Keybindings
2. Scegli preset: VSCode, Vim, Emacs

### Fonts

Supportati i font ligature:
- Fira Code
- JetBrains Mono
- Cascadia Code

## 📊 Limiti Tier Gratuito

✅ **Incluso:**
- Sandbox pubblici illimitati
- 1 sandbox privato
- 20 build Expo/mese
- Live collaboration
- GitHub sync

⚠️ **Limiti:**
- 2GB storage
- 4 ore compute/mese (generoso per hobby)
- Sandbox va in sleep dopo 24h inattività

## 🚀 Performance Tips

1. **Chiudi tab inutilizzate** - Libera memoria browser
2. **Usa preview mobile** invece di emulatore - Più veloce
3. **Disabilita estensioni browser** - Possono rallentare
4. **Clear cache periodicamente** - Mantiene performance

## 📱 Alternative se CodeSandbox è Lento

Se CodeSandbox diventa lento:

**Opzione 1: Gitpod**
- https://gitpod.io
- Più potente per progetti grandi
- 50h/mese gratis

**Opzione 2: StackBlitz**
- https://stackblitz.com
- Ottimo per React Native Web
- Instant loading

**Opzione 3: Locale**
- Setup su computer personale
- Prestazioni massime
- Vedi README.md per istruzioni

## 🎓 Risorse CodeSandbox

- Docs: https://codesandbox.io/docs
- Templates: https://codesandbox.io/explore
- Blog: https://codesandbox.io/blog
- Discord: Community ufficiale

---

**Pro Tip**: Salva il link del tuo Sandbox nei bookmark! 🔖

Hai problemi? Apri un issue su GitHub o chiedi nella community Discord.
