# 🎯 Guide Ultra-Simplifié - Déploiement CongoRide
## Pour le compte : **Edngroup25@gmail.com**

---

## ✅ EN 5 ÉTAPES SEULEMENT !

### 📱 ÉTAPE 1 : Se connecter à Google Cloud (5 min)

1. **Va sur** : https://console.cloud.google.com
2. **Connecte-toi avec** : **Edngroup25@gmail.com**
3. **Active l'essai gratuit** (300$ offerts)
   - Ajoute une carte bancaire (pas de débit sans ton accord)
4. **Crée un projet** : Clique sur "Nouveau projet"
   - Nom : **CongoRide**
   - Note l'ID généré (ex: `congo-ride-123456`)

**✅ ÉTAPE 1 TERMINÉE !**

---

### 💻 ÉTAPE 2 : Installer Google Cloud SDK (10 min)

**Sur Windows :**
1. Télécharge : https://cloud.google.com/sdk/docs/install
2. Lance `GoogleCloudSDKInstaller.exe`
3. Installe tout par défaut
4. Quand demandé, connecte-toi avec **Edngroup25@gmail.com**

**Sur Mac/Linux :**
```bash
curl https://sdk.cloud.google.com | bash
exec -l $SHELL
gcloud init
# Connecte-toi avec Edngroup25@gmail.com
```

**✅ ÉTAPE 2 TERMINÉE !**

---

### 🗄️ ÉTAPE 3 : Créer la base de données (15 min)

**Ouvre un terminal/cmd et copie-colle ces commandes une par une :**

```bash
# 1. Active les APIs nécessaires (attends 2-3 min)
gcloud services enable run.googleapis.com sql-component.googleapis.com sqladmin.googleapis.com cloudbuild.googleapis.com

# 2. Crée la base de données PostgreSQL
# ⚠️ REMPLACE "MonMotDePasseSecure2024" par TON mot de passe !
gcloud sql instances create congo-ride-db --database-version=POSTGRES_15 --tier=db-f1-micro --region=europe-west1 --root-password=MonMotDePasseSecure2024 --storage-size=10GB

# 3. Crée la base de données application
gcloud sql databases create congo_ride_db --instance=congo-ride-db

# 4. Crée l'utilisateur application
# ⚠️ REMPLACE "AutreMotDePasse2024" par un autre mot de passe !
gcloud sql users create congoride_user --instance=congo-ride-db --password=AutreMotDePasse2024
```

**✅ ÉTAPE 3 TERMINÉE !**

---

### 🚀 ÉTAPE 4 : Déployer le backend (10 min)

**C'est la partie la plus simple !**

1. **Va dans le dossier backend de ton projet**
   ```bash
   cd chemin/vers/backend
   ```

2. **Sur Windows, double-clique sur** : `deploy.bat`
   **Sur Mac/Linux, exécute** :
   ```bash
   chmod +x deploy.sh
   ./deploy.sh
   ```

3. **Quand demandé, entre l'ID de ton projet** (noté à l'étape 1)

4. **Attends 5-10 minutes...**

5. **BOOM ! 🎉 Ton API est en ligne !**

Le script va te donner une URL comme :
```
https://congo-ride-backend-xxxxx-ew.a.run.app
```

**✅ ÉTAPE 4 TERMINÉE !**

---

### ✅ ÉTAPE 5 : Tester que tout fonctionne (2 min)

**Teste ton API :**

**Option 1 - Dans ton navigateur :**
- Va sur : `https://congo-ride-backend-xxxxx-ew.a.run.app/health`
- Tu devrais voir : `{"status":"ok","timestamp":"..."}`

**Option 2 - En ligne de commande :**
```bash
curl https://congo-ride-backend-xxxxx-ew.a.run.app/health
```

**✅ SI TU VOIS "status":"ok" → TOUT MARCHE ! 🎉**

---

## 🎊 FÉLICITATIONS !

**Ton backend CongoRide est maintenant hébergé sur Google Cloud !**

### 📝 Note bien ces informations :

```
✅ Compte Google Cloud : Edngroup25@gmail.com
✅ Projet ID : congo-ride-XXXXXX (celui que tu as noté)
✅ URL API : https://congo-ride-backend-xxxxx-ew.a.run.app
✅ Base de données : congo-ride-db
✅ Region : europe-west1
```

---

## 🔄 Pour mettre à jour ton code plus tard

**C'est super simple, juste 2 commandes :**

```bash
# 1. Va dans le dossier backend
cd backend

# 2. Redéploie
gcloud run deploy congo-ride-backend --source . --region europe-west1

# C'est tout ! Les changements sont en ligne en 3-5 minutes
```

---

## 📊 Voir ce que tu dépenses

1. Va sur : https://console.cloud.google.com/billing
2. Connecte-toi avec **Edngroup25@gmail.com**
3. Tu verras :
   - Tes 300$ de crédits gratuits
   - Combien tu as utilisé
   - Tes dépenses du jour

**💡 Astuce** : Configure des alertes pour être prévenu si tu dépasses un certain montant !

---

## 🆘 Problèmes ?

### "Command not found: gcloud"
➜ Tu n'as pas installé Google Cloud SDK (retourne à l'étape 2)

### "Permission denied"
➜ Reconnecte-toi avec : `gcloud auth login`

### "Project not found"
➜ Vérifie que tu as bien créé le projet sur https://console.cloud.google.com

### L'API ne répond pas
➜ Attends 2-3 minutes après le déploiement, puis réessaye

### Autre problème
➜ Regarde les logs : `gcloud run services logs tail congo-ride-backend --region europe-west1`

---

## 📞 Liens utiles

- **Console Google Cloud** : https://console.cloud.google.com
- **Ton compte** : Edngroup25@gmail.com
- **Cloud Run** : https://console.cloud.google.com/run
- **Base de données** : https://console.cloud.google.com/sql
- **Facturation** : https://console.cloud.google.com/billing

---

## 🎯 Prochaines étapes

Maintenant que ton backend est en ligne :

1. ✅ Configure tes clés API (SMS, Airtel Money, MTN MoMo)
2. ✅ Mets cette URL dans tes applications mobiles
3. ✅ Développe les apps client et conducteur
4. ✅ Teste tout le système
5. 🚀 **LANCE CongoRide !**

---

## 🔐 Sécurité - IMPORTANT !

**⚠️ NE PARTAGE JAMAIS :**
- Tes mots de passe de base de données
- Tes clés API (SMS, Mobile Money, Google Maps)
- Ton JWT secret
- L'accès à ton compte Edngroup25@gmail.com

**✅ TOUJOURS :**
- Utilise des mots de passe forts
- Active l'authentification à 2 facteurs sur Gmail
- Surveille tes dépenses Cloud
- Fais des sauvegardes régulières de ta base de données

---

**🎉 C'est tout ! Ton backend est maintenant sur Google Cloud avec le compte Edngroup25@gmail.com !**

*Guide créé spécifiquement pour : Edngroup25@gmail.com*  
*Dernière mise à jour : Décembre 2024*

---

## 💡 Questions fréquentes

**Q : Combien ça coûte par mois ?**  
R : Avec l'offre gratuite (300$ pour 90 jours), c'est GRATUIT au début. Après, environ 60-80$/mois.

**Q : Je peux arrêter le service quand je veux ?**  
R : Oui, totalement. Tu peux tout supprimer en 2 clics depuis la console.

**Q : C'est sécurisé ?**  
R : Oui ! Google Cloud est utilisé par des millions d'entreprises. HTTPS automatique, données chiffrées.

**Q : Je peux changer de région plus tard ?**  
R : Oui, mais c'est plus simple de choisir la bonne dès le début (europe-west1 est bien pour le Congo).

**Q : Et si j'ai besoin d'aide ?**  
R : Regarde le guide complet `DEPLOYMENT_GUIDE_EDNGROUP.md` ou contacte le support Google Cloud.

---

**📧 Compte configuré : Edngroup25@gmail.com**  
**🚀 CongoRide - Let's Go ! 🇨🇬**
