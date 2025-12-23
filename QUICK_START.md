# 🚀 Guide de Démarrage Rapide - CongoRide

## 🎯 Pour commencer MAINTENANT

### 1️⃣ Tester la démo interactive (2 minutes)

**Fichier** : `congo-ride-demo.html`

1. Ouvrez le fichier `congo-ride-demo.html` dans votre navigateur
2. Vous verrez deux interfaces côte à côte :
   - 👤 Application Client (gauche)
   - 🚗 Application Conducteur (droite)
3. Testez le flow complet :
   - **Client** : Entrez un numéro → Demandez une course
   - **Conducteur** : Passez en ligne → Acceptez la course
4. Changez de langue (FR/EN) avec les boutons en haut

**✨ Cette démo simule le fonctionnement réel de l'application !**

---

### 2️⃣ Lancer le backend localement (10 minutes)

#### Prérequis
```bash
# Vérifiez que vous avez :
node --version  # v18+ requis
npm --version
psql --version  # PostgreSQL
redis-cli --version  # Redis
```

#### Installation rapide

```bash
# 1. Aller dans le dossier backend
cd backend

# 2. Installer les dépendances
npm install

# 3. Créer la base de données
createdb congo_ride_db

# 4. Configurer l'environnement
cp .env.example .env
# Éditer .env avec vos configurations

# 5. Démarrer le serveur
npm run dev
```

**Le serveur démarre sur** : `http://localhost:3000`

**Tester l'API** :
```bash
curl http://localhost:3000/health
```

---

### 3️⃣ Déployer sur Google Cloud (30 minutes)

#### Option A : Déploiement automatique

```bash
# 1. Installer Google Cloud SDK
curl https://sdk.cloud.google.com | bash

# 2. Se connecter
gcloud auth login

# 3. Créer le projet
gcloud projects create congo-ride-app
gcloud config set project congo-ride-app

# 4. Déployer (depuis le dossier backend)
cd backend
gcloud run deploy congo-ride-backend \
    --source . \
    --region europe-west1 \
    --allow-unauthenticated
```

**✅ Votre API est en ligne !**

#### Option B : Suivre le guide complet

Voir : `docs/DEPLOYMENT_GUIDE_GCP.md`

---

### 4️⃣ Développer les applications mobiles (1-2 semaines)

#### Setup React Native

```bash
# 1. Installer Expo CLI
npm install -g expo-cli

# 2. Créer le projet
npx create-expo-app congo-ride-mobile
cd congo-ride-mobile

# 3. Installer les dépendances essentielles
npm install @react-navigation/native @react-navigation/stack
npm install react-native-maps
npm install axios socket.io-client
npm install @react-native-async-storage/async-storage

# 4. Démarrer le projet
npx expo start
```

**📱 Scannez le QR code avec Expo Go sur votre téléphone**

**Guide complet** : `docs/MOBILE_APP_GUIDE.md`

---

## 📋 Checklist de lancement

### Phase Technique
- [ ] Backend déployé sur Google Cloud
- [ ] Base de données configurée
- [ ] SMS provider connecté (partenariat local)
- [ ] Airtel Money intégré (clés API)
- [ ] MTN MoMo intégré (clés API)
- [ ] Google Maps configuré (clé API)
- [ ] Applications mobiles développées
- [ ] Dashboard admin développé
- [ ] Tests complets effectués

### Phase Business
- [ ] Domaine acheté (ex: congoride.com)
- [ ] CGU et politique confidentialité rédigées
- [ ] Recrutement conducteurs pilotes (10-20)
- [ ] Formation équipe support
- [ ] Stratégie marketing définie
- [ ] Budget marketing alloué

### Phase Lancement
- [ ] Beta test avec utilisateurs réels (50-100)
- [ ] Collecte et analyse feedback
- [ ] Ajustements nécessaires
- [ ] Campagne marketing lancée
- [ ] Support client opérationnel
- [ ] Monitoring actif

---

## 💡 Astuces pour réussir

### 1. Commencez petit
- Lancez sur **un quartier** de Brazzaville d'abord
- Recrutez **10-15 conducteurs** motivés
- Ciblez **100-200 utilisateurs** initiaux
- Perfectionnez le service avant de scaler

### 2. Focus qualité
- Temps de réponse rapide (< 2 minutes)
- Support client réactif (WhatsApp/téléphone)
- Formation continue des conducteurs
- Collecte active de feedback

### 3. Marketing efficace
- **Bouche-à-oreille** : Incitez au partage
- **Promotions lancement** : Premières courses réduites
- **Partenariats locaux** : Restaurants, commerces
- **Réseaux sociaux** : Facebook, Instagram, TikTok

### 4. Gestion financière
- Suivez vos KPIs quotidiennement
- Optimisez les coûts cloud
- Négociez les tarifs SMS
- Prévoyez une trésorerie suffisante

---

## 🆘 Résolution de problèmes courants

### Le backend ne démarre pas
```bash
# Vérifier que PostgreSQL est lancé
pg_isready

# Vérifier que Redis est lancé
redis-cli ping

# Vérifier les variables d'environnement
cat .env

# Voir les logs d'erreur
npm run dev
```

### L'app mobile ne se connecte pas à l'API
```bash
# Sur Android, utilisez l'IP locale au lieu de localhost
# Dans .env :
API_URL=http://192.168.1.X:3000

# Ou utilisez ngrok pour exposer votre API locale :
ngrok http 3000
```

### Les SMS ne sont pas envoyés
```bash
# En développement, les SMS sont loggés dans la console
# Vérifiez les logs du serveur

# En production, vérifiez :
# 1. SMS_API_URL est correct
# 2. SMS_API_KEY est valide
# 3. Le format du numéro (+242...)
```

---

## 📊 Métriques à suivre dès le départ

### Journalières
- Nombre de courses
- Taux d'acceptation conducteurs
- Temps d'attente moyen
- Taux d'annulation

### Hebdomadaires
- Nouveaux utilisateurs
- Nouveaux conducteurs
- Revenus plateforme
- Satisfaction client (rating)

### Mensuelles
- Croissance utilisateurs actifs
- Retention conducteurs
- Coûts d'acquisition (CAC)
- Lifetime value (LTV)

---

## 📞 Support et Aide

### Documentation disponible
1. **README.md** : Vue d'ensemble complète
2. **PROJECT_SUMMARY.md** : Résumé exécutif
3. **DEPLOYMENT_GUIDE_GCP.md** : Déploiement cloud
4. **MOBILE_APP_GUIDE.md** : Applications mobiles

### Fichiers importants
- `backend/.env.example` : Configuration environnement
- `backend/package.json` : Dépendances backend
- `backend/server.js` : Point d'entrée serveur
- `congo-ride-demo.html` : Démo interactive

### Ressources externes
- [Google Cloud Console](https://console.cloud.google.com)
- [Expo Documentation](https://docs.expo.dev)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [Node.js Docs](https://nodejs.org/docs/)

---

## 🎉 Vous êtes prêt !

**Le système est entièrement conçu et prêt à être déployé.**

**Prochaines étapes** :
1. ✅ Testez la démo HTML
2. ✅ Lancez le backend localement
3. ✅ Créez votre compte Google Cloud
4. ✅ Déployez en production
5. ✅ Développez les apps mobiles
6. ✅ Recrutez vos premiers conducteurs
7. 🚀 **LANCEZ !**

---

**🇨🇬 Bonne chance avec CongoRide ! 🚗**

*Made with ❤️ for Congo-Brazzaville*
