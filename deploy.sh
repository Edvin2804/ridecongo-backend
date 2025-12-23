#!/bin/bash

# 🚀 Script de déploiement automatique CongoRide
# Compte Google Cloud : Edngroup25@gmail.com
# ⚠️ IMPORTANT : Exécute ce script depuis le dossier backend/

echo "=========================================="
echo "🚗 CongoRide - Déploiement automatique"
echo "=========================================="
echo ""
echo "Compte : Edngroup25@gmail.com"
echo ""

# Couleurs
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Fonction pour afficher les messages
info() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

warning() {
    echo -e "${YELLOW}[ATTENTION]${NC} $1"
}

error() {
    echo -e "${RED}[ERREUR]${NC} $1"
}

# Vérifier si gcloud est installé
if ! command -v gcloud &> /dev/null; then
    error "Google Cloud SDK n'est pas installé !"
    echo "Installe-le depuis : https://cloud.google.com/sdk/docs/install"
    exit 1
fi

info "Google Cloud SDK détecté ✓"

# Vérifier la connexion
ACCOUNT=$(gcloud config get-value account 2>/dev/null)
if [ "$ACCOUNT" != "edngroup25@gmail.com" ]; then
    warning "Tu n'es pas connecté avec Edngroup25@gmail.com"
    echo "Connexion en cours..."
    gcloud auth login
fi

info "Connecté avec : $(gcloud config get-value account)"

# Demander l'ID du projet
echo ""
echo "Quel est l'ID de ton projet Google Cloud ?"
echo "(Format: congo-ride-XXXXXX)"
read -p "ID du projet : " PROJECT_ID

if [ -z "$PROJECT_ID" ]; then
    error "L'ID du projet ne peut pas être vide !"
    exit 1
fi

# Configurer le projet
info "Configuration du projet : $PROJECT_ID"
gcloud config set project $PROJECT_ID

# Vérifier si le projet existe
if ! gcloud projects describe $PROJECT_ID &>/dev/null; then
    error "Le projet $PROJECT_ID n'existe pas !"
    echo "Crée-le d'abord sur : https://console.cloud.google.com"
    exit 1
fi

info "Projet trouvé ✓"

# Activer les APIs
echo ""
info "Activation des APIs Google Cloud..."
gcloud services enable \
    run.googleapis.com \
    sql-component.googleapis.com \
    sqladmin.googleapis.com \
    cloudbuild.googleapis.com \
    --quiet

info "APIs activées ✓"

# Vérifier si le Dockerfile existe
if [ ! -f "Dockerfile" ]; then
    warning "Dockerfile non trouvé, création..."
    cat > Dockerfile << 'EOF'
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 8080

CMD ["node", "server.js"]
EOF
    info "Dockerfile créé ✓"
fi

# Vérifier si .dockerignore existe
if [ ! -f ".dockerignore" ]; then
    info "Création du .dockerignore..."
    cat > .dockerignore << 'EOF'
node_modules
npm-debug.log
.env
.env.local
.git
.gitignore
README.md
docs/
*.md
.DS_Store
EOF
    info ".dockerignore créé ✓"
fi

# Demander confirmation pour déployer
echo ""
warning "Prêt à déployer sur Cloud Run !"
echo "Région : europe-west1"
echo "Projet : $PROJECT_ID"
echo ""
read -p "Continuer ? (o/n) : " CONFIRM

if [ "$CONFIRM" != "o" ] && [ "$CONFIRM" != "O" ]; then
    info "Déploiement annulé."
    exit 0
fi

# Déploiement
echo ""
info "🚀 Déploiement en cours..."
echo "⏱️  Cela peut prendre 5-10 minutes..."
echo ""

gcloud run deploy congo-ride-backend \
    --source . \
    --region europe-west1 \
    --platform managed \
    --allow-unauthenticated \
    --memory 512Mi \
    --cpu 1 \
    --min-instances 1 \
    --max-instances 10 \
    --port 8080 \
    --set-env-vars NODE_ENV=production,PORT=8080

if [ $? -eq 0 ]; then
    echo ""
    echo "=========================================="
    info "🎉 DÉPLOIEMENT RÉUSSI !"
    echo "=========================================="
    echo ""
    
    # Obtenir l'URL
    SERVICE_URL=$(gcloud run services describe congo-ride-backend \
        --region europe-west1 \
        --format 'value(status.url)')
    
    echo "📍 URL de ton API : $SERVICE_URL"
    echo ""
    echo "✅ Teste ton API :"
    echo "   curl $SERVICE_URL/health"
    echo ""
    echo "📊 Voir les logs :"
    echo "   gcloud run services logs tail congo-ride-backend --region europe-west1"
    echo ""
    echo "🌐 Console Cloud Run :"
    echo "   https://console.cloud.google.com/run?project=$PROJECT_ID"
    echo ""
else
    error "Échec du déploiement !"
    echo "Vérifie les logs ci-dessus pour identifier le problème."
    exit 1
fi

# Tester l'API
echo ""
info "Test de l'API..."
sleep 5

HEALTH_RESPONSE=$(curl -s $SERVICE_URL/health)
if [ $? -eq 0 ]; then
    info "✓ API opérationnelle !"
    echo "Réponse : $HEALTH_RESPONSE"
else
    warning "L'API ne répond pas encore. Attends quelques minutes."
fi

echo ""
echo "=========================================="
info "✅ Tout est prêt !"
echo "=========================================="
echo ""
echo "Prochaines étapes :"
echo "1. Configure tes secrets (SMS, Mobile Money)"
echo "2. Configure la base de données Cloud SQL"
echo "3. Mets à jour l'URL API dans tes apps mobiles"
echo "4. Lance tes applications !"
echo ""
echo "Guide complet : DEPLOYMENT_GUIDE_EDNGROUP.md"
echo ""
