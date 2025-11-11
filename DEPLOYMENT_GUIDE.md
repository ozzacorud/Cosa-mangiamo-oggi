# 🚀 Deployment Guide - App Store & Google Play

## 📋 Pre-requisiti

### Account Necessari

| Servizio | Costo | Link |
|----------|-------|------|
| Apple Developer Program | $99/anno | https://developer.apple.com |
| Google Play Console | $25 una tantum | https://play.google.com/console |
| Expo EAS (Free tier) | Gratis | https://expo.dev |

### Preparazione Assets

#### 1. App Icon (1024x1024px)
- Formato: PNG
- Trasparente: No
- Design: Logo principale app
- Tool: https://www.figma.com o Canva

#### 2. Splash Screen (1242x2436px iPhone, 1440x2560px Android)
- Sfondo: Colore brand (#2EA169)
- Logo centrale
- Tool: https://appicon.co/#splash-screen

#### 3. Screenshots (richiesti dagli store)

**iOS - 6.5" iPhone (1242x2688px):**
- Home screen
- Dispensa piena
- Lista spesa
- Recipe detail
- Profilo utente

**Android (1080x1920px):**
- Stessi screenshot di iOS

Tool: https://www.screely.com o https://screenshot.rocks

## 🍎 Deploy iOS (App Store)

### Step 1: Configurazione Apple Developer

1. Vai su https://developer.apple.com
2. Account → Certificates, IDs & Profiles
3. Identifiers → Click "+" per nuovo App ID
   - Description: `Cosa Mangiamo Oggi`
   - Bundle ID: `com.yourcompany.cosamangiamooggi`
   - Capabilities: Push Notifications ✓

### Step 2: Configurazione EAS

```bash
# Installa EAS CLI globalmente
npm install -g eas-cli

# Login
eas login

# Configure progetto
eas build:configure
```

**Modifica `eas.json`:**
```json
{
  "build": {
    "production": {
      "ios": {
        "bundleIdentifier": "com.yourcompany.cosamangiamooggi",
        "buildNumber": "1.0.0"
      }
    }
  },
  "submit": {
    "production": {
      "ios": {
        "appleId": "your-apple-id@email.com",
        "ascAppId": "123456789",
        "appleTeamId": "ABCD1234"
      }
    }
  }
}
```

### Step 3: Build Production

```bash
# Build per App Store
eas build --platform ios --profile production

# Attendi ~15-20 minuti
# Riceverai email quando completato
```

### Step 4: Submit ad App Store

**Opzione A: Automatico (consigliato)**
```bash
eas submit --platform ios --profile production
```

**Opzione B: Manuale**
1. Scarica `.ipa` da EAS dashboard
2. Usa Transporter app (da Mac App Store)
3. Drag & drop dell'IPA
4. Upload ad App Store Connect

### Step 5: App Store Connect

1. Vai su https://appstoreconnect.apple.com
2. My Apps → "+" → New App
3. Compila informazioni:
   - **Name**: Cosa Mangiamo Oggi
   - **Primary Language**: Italian
   - **Bundle ID**: (scegli quello creato)
   - **SKU**: cosamangiamooggi
   
4. **App Information:**
   - Category: Food & Drink
   - Subtitle: "Gestisci dispensa e riduci sprechi"
   - Keywords: "ricette, dispensa, spesa, sprechi, cucina"
   
5. **Pricing**: Free

6. **Prepare for Submission:**
   - Screenshots (tutti i device sizes)
   - Description:
   ```
   Cosa Mangiamo Oggi ti aiuta a gestire la tua dispensa, pianificare la spesa 
   e ridurre gli sprechi alimentari con ricette personalizzate.
   
   CARATTERISTICHE:
   • Dispensa digitale con tracking scadenze
   • Lista della spesa sincronizzata con la famiglia
   • Ricette personalizzate con AI
   • Scanner codice a barre
   • Notifiche prodotti in scadenza
   • Statistiche sprechi evitati
   
   100% gratuita, senza acquisti in-app.
   ```
   
   - Support URL: `https://yourwebsite.com/support`
   - Marketing URL: `https://yourwebsite.com`
   - Privacy Policy URL: `https://yourwebsite.com/privacy`
   
7. **Build**: Seleziona il build caricato da EAS

8. **Submit for Review**

### Step 6: Revisione Apple

- **Tempo medio**: 24-48 ore
- **Possibili richieste**: screenshots migliori, descrizione più chiara
- **Tracking**: App Store Connect → Activity → Submission

## 🤖 Deploy Android (Google Play)

### Step 1: Google Play Console

1. Vai su https://play.google.com/console
2. Create App
   - App name: `Cosa Mangiamo Oggi`
   - Default language: Italian
   - App/Game: App
   - Free/Paid: Free

### Step 2: Build Production

```bash
# Build AAB (Android App Bundle)
eas build --platform android --profile production

# Attendi ~10 minuti
```

### Step 3: Upload a Google Play

**Opzione A: Automatico**
```bash
# Prima volta: genera service account key
eas credentials

# Poi submit
eas submit --platform android --profile production
```

**Opzione B: Manuale**
1. Scarica `.aab` da EAS dashboard
2. Play Console → Release → Production
3. Create new release
4. Upload AAB
5. Release name: `1.0.0`

### Step 4: Store Listing

1. **Main Store Listing:**
   - App name: Cosa Mangiamo Oggi
   - Short description (80 chars):
   ```
   Gestisci dispensa, riduci sprechi e cucina con ricette personalizzate AI
   ```
   - Full description:
   ```
   Trasforma la gestione della tua cucina con Cosa Mangiamo Oggi!
   
   🥘 DISPENSA INTELLIGENTE
   Tieni traccia di tutti i prodotti con tracking automatico delle scadenze.
   Ricevi notifiche prima che qualcosa scada.
   
   🛒 LISTA SPESA CONDIVISA
   Sincronizza in tempo reale con tutta la famiglia.
   Aggiungi prodotti con un tap o scansionando il codice a barre.
   
   🤖 RICETTE PERSONALIZZATE
   L'AI suggerisce ricette basate su ciò che hai in dispensa.
   Riduci gli sprechi usando prodotti in scadenza.
   
   👨‍🍳 MODALITÀ CUCINA
   Segui le ricette passo-passo con timer integrati.
   Salva le tue ricette preferite.
   
   📊 STATISTICHE
   Scopri quanto hai risparmiato e quanti sprechi hai evitato.
   
   ✨ CARATTERISTICHE:
   • Categorizzazione automatica prodotti
   • Scanner codice a barre
   • Sincronizzazione cloud
   • Gruppi familiari
   • Notifiche intelligenti
   • Modalità offline
   • Privacy-first design
   
   100% GRATUITA - Nessun acquisto in-app, nessun abbonamento.
   ```
   
2. **Graphics:**
   - Icon: 512x512px
   - Feature graphic: 1024x500px
   - Screenshots: minimo 2, massimo 8
   - Promo video (opzionale): YouTube link

3. **Categorization:**
   - App category: Food & Drink
   - Tags: Ricette, Cucina, Shopping, Famiglia

4. **Contact details:**
   - Email: support@yourapp.com
   - Website: https://yourwebsite.com
   - Privacy Policy: https://yourwebsite.com/privacy

### Step 5: Content Rating

1. Completa questionario:
   - Violence: None
   - Sexual content: None
   - Language: Inoffensive only
   - Drugs: No reference
   - Gambling: No gambling content

2. Ottieni rating automatico (solitamente: Everyone)

### Step 6: Target Audience

- Target age: 13+
- Ads: Yes (se usi AdMob)

### Step 7: Privacy & Security

1. **Data Safety:**
   - Location: No
   - Personal info: Email (per account)
   - Photos: Yes (per salvare ricette)
   - Camera: Yes (per barcode)
   - Data encryption: In transit & at rest
   - User can delete data: Yes

2. **Privacy Policy**: Link richiesto obbligatoriamente

### Step 8: Release

1. Countries: Worldwide (o seleziona specifici)
2. Review summary: OK
3. Send for Review

**Tempo revisione Google**: 2-7 giorni

## 📱 Post-Release

### Monitoring

**iOS - App Store Connect:**
- Sales and Trends
- Crashes & Diagnostics
- Customer Reviews

**Android - Play Console:**
- Statistics
- Crashes & ANRs
- User feedback

### Analytics Setup

Aggiungi tracking in `App.tsx`:

```typescript
import posthog from 'posthog-react-native'

posthog.init('YOUR_POSTHOG_KEY', {
  host: 'https://app.posthog.com'
})

// Track screens
posthog.screen('HomeScreen')
```

### OTA Updates (Over-The-Air)

Senza ripassare per review stores:

```bash
# Update JavaScript bundle
eas update --branch production --message "Fix minor bug"

# Users riceveranno update alla prossima apertura app
```

## 🐛 Crash Reporting

### Sentry Setup (opzionale ma consigliato)

```bash
npm install @sentry/react-native

# Configure
npx @sentry/wizard@latest -i reactNative
```

```typescript
// App.tsx
import * as Sentry from '@sentry/react-native'

Sentry.init({
  dsn: 'YOUR_SENTRY_DSN',
  environment: __DEV__ ? 'development' : 'production',
})
```

## 📈 Marketing Pre-Launch

### 1. Landing Page
- https://carrd.co (gratis)
- Email signup form
- Screenshot e features

### 2. Product Hunt
- Launch quando hai ~100 beta users
- Prepara screenshot e video demo
- https://www.producthunt.com

### 3. Social Media
- Twitter/X: Tweet con screenshot
- Instagram: Reel con demo app
- TikTok: Short video 15-30s
- Reddit: r/androidapps, r/iOSapps

### 4. Press Kit
Crea cartella con:
- Logo (varie dimensioni)
- Screenshots high-res
- App description
- Founder photo & bio
- Contact info

## ✅ Launch Checklist

**Pre-Submit:**
- [ ] Test su device fisici (iOS + Android)
- [ ] Privacy Policy pubblicata
- [ ] Terms of Service pubblicati
- [ ] Support email attivo
- [ ] Website/landing page live
- [ ] Assets (icon, screenshots) pronti
- [ ] Analytics configurate
- [ ] Crash reporting setup

**iOS Specific:**
- [ ] Bundle ID registrato
- [ ] Provisioning profile ok
- [ ] App Store Connect info complete
- [ ] Test su TestFlight (beta)

**Android Specific:**
- [ ] Keystore salvato in sicuro (BACKUP!)
- [ ] Content rating complete
- [ ] Data safety form complete

**Post-Launch:**
- [ ] Monitor crash reports
- [ ] Rispondi a review entro 24h
- [ ] Track KPIs (downloads, DAU, retention)
- [ ] Prepara update 1.1 con feedback users

## 🔄 Update Workflow

### Minor Updates (bug fixes)
```bash
# 1. Fix bug nel codice
# 2. Update version in app.json
# 3. OTA update (immediate)
eas update --branch production --message "Fix login bug"
```

### Major Updates (new features)
```bash
# 1. Develop feature
# 2. Bump version in app.json (1.0.0 → 1.1.0)
# 3. Build new binary
eas build --platform all --profile production

# 4. Submit to stores
eas submit --platform all --profile production
```

## 💰 Monetization Activation

### AdMob Setup
1. https://admob.google.com
2. Create App
3. Create Ad Units:
   - Banner: Bottom shopping list
   - Native: Recipe details
   - Interstitial: After cooking session
4. Add App & Ad Unit IDs to `.env`

### Amazon Affiliates
1. https://affiliate-program.amazon.com
2. Application review (~3 giorni)
3. Get Associate ID
4. Add to purchase links in pantry items

## 🎯 Success Metrics

**Week 1:**
- 100+ downloads
- 50+ active users
- 4.0+ rating
- <1% crash rate

**Month 1:**
- 500+ downloads
- 200+ MAU
- 4.5+ rating
- 30%+ D7 retention

**Month 3:**
- 2000+ downloads
- 800+ MAU
- Featured in Food & Drink category

---

**Tempo totale deploy (prima volta):** 5-10 giorni  
**Costo totale annuale:** €100-130

Buona fortuna con il lancio! 🚀
