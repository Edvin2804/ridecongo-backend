const { User, OTP } = require('../models');
const jwt = require('jsonwebtoken');
const smsService = require('../services/smsService');

class AuthController {
  /**
   * Envoyer un code OTP
   */
  async sendOTP(req, res) {
    try {
      const { phone, language = 'fr' } = req.body;

      if (!phone) {
        return res.status(400).json({ error: 'Numéro de téléphone requis' });
      }

      // Nettoyer le numéro
      const cleanPhone = phone.replace(/\D/g, '');
      const formattedPhone = cleanPhone.startsWith('242') ? cleanPhone : `242${cleanPhone}`;

      // Générer un code à 6 chiffres
      const code = Math.floor(100000 + Math.random() * 900000).toString();

      // Expiration dans 5 minutes
      const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

      // Invalider les anciens OTP
      await OTP.update(
        { isUsed: true },
        { where: { phone: formattedPhone, isUsed: false } }
      );

      // Créer le nouvel OTP
      await OTP.create({
        phone: formattedPhone,
        code,
        expiresAt
      });

      // Envoyer le SMS
      await smsService.sendOTP(formattedPhone, code, language);

      res.json({
        success: true,
        message: language === 'fr' ? 'Code envoyé avec succès' : 'Code sent successfully',
        expiresIn: 300 // secondes
      });

    } catch (error) {
      console.error('Erreur sendOTP:', error);
      res.status(500).json({ error: 'Erreur lors de l\'envoi du code' });
    }
  }

  /**
   * Vérifier l'OTP et connecter/inscrire l'utilisateur
   */
  async verifyOTP(req, res) {
    try {
      const { phone, code, name, language = 'fr', role = 'client' } = req.body;

      if (!phone || !code) {
        return res.status(400).json({ error: 'Téléphone et code requis' });
      }

      // Nettoyer le numéro
      const cleanPhone = phone.replace(/\D/g, '');
      const formattedPhone = cleanPhone.startsWith('242') ? cleanPhone : `242${cleanPhone}`;

      // Trouver l'OTP
      const otp = await OTP.findOne({
        where: {
          phone: formattedPhone,
          code,
          isUsed: false
        },
        order: [['createdAt', 'DESC']]
      });

      if (!otp) {
        return res.status(400).json({ error: 'Code invalide' });
      }

      // Vérifier la validité
      if (!otp.isValid()) {
        return res.status(400).json({ error: 'Code expiré ou invalide' });
      }

      // Incrémenter les tentatives
      otp.attempts += 1;
      await otp.save();

      // Marquer l'OTP comme utilisé
      otp.isUsed = true;
      await otp.save();

      // Chercher ou créer l'utilisateur
      let user = await User.findOne({ where: { phone: formattedPhone } });

      if (!user) {
        // Créer un nouvel utilisateur
        if (!name) {
          return res.status(400).json({ error: 'Nom requis pour l\'inscription' });
        }

        user = await User.create({
          phone: formattedPhone,
          name,
          language,
          role,
          isVerified: true
        });
      } else {
        // Mettre à jour la dernière connexion
        user.lastLogin = new Date();
        user.isVerified = true;
        await user.save();
      }

      // Vérifier si l'utilisateur est bloqué
      if (user.isBlocked) {
        return res.status(403).json({ 
          error: 'Compte bloqué',
          reason: user.blockReason 
        });
      }

      // Générer le token JWT
      const token = jwt.sign(
        { 
          userId: user.id, 
          phone: user.phone, 
          role: user.role 
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
      );

      res.json({
        success: true,
        token,
        user: {
          id: user.id,
          phone: user.phone,
          name: user.name,
          role: user.role,
          language: user.language,
          rating: user.rating,
          photoUrl: user.photoUrl,
          isVerified: user.isVerified
        }
      });

    } catch (error) {
      console.error('Erreur verifyOTP:', error);
      res.status(500).json({ error: 'Erreur lors de la vérification' });
    }
  }

  /**
   * Obtenir le profil de l'utilisateur connecté
   */
  async getProfile(req, res) {
    try {
      const user = await User.findByPk(req.user.userId, {
        attributes: { exclude: ['password'] }
      });

      if (!user) {
        return res.status(404).json({ error: 'Utilisateur non trouvé' });
      }

      res.json({ user });

    } catch (error) {
      console.error('Erreur getProfile:', error);
      res.status(500).json({ error: 'Erreur serveur' });
    }
  }

  /**
   * Mettre à jour le profil
   */
  async updateProfile(req, res) {
    try {
      const { name, email, language, photoUrl } = req.body;

      const user = await User.findByPk(req.user.userId);

      if (!user) {
        return res.status(404).json({ error: 'Utilisateur non trouvé' });
      }

      // Mise à jour
      if (name) user.name = name;
      if (email) user.email = email;
      if (language) user.language = language;
      if (photoUrl) user.photoUrl = photoUrl;

      await user.save();

      res.json({
        success: true,
        user: {
          id: user.id,
          phone: user.phone,
          name: user.name,
          email: user.email,
          role: user.role,
          language: user.language,
          photoUrl: user.photoUrl
        }
      });

    } catch (error) {
      console.error('Erreur updateProfile:', error);
      res.status(500).json({ error: 'Erreur lors de la mise à jour' });
    }
  }
}

module.exports = new AuthController();
