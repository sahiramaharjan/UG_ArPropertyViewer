const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');

// Public routes
router.post('/register', authController.register);
router.post('/login', authController.login);

// Admin routes - protected (both auth and adminAuth middleware)
router.get('/users', auth, adminAuth, authController.getAllUsers);
router.delete('/users/:id', auth, adminAuth, authController.deleteUser);

module.exports = router;