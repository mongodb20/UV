const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.get('/', (req, res) => res.render('index', { title: 'Urban Voice' }));
router.get('/login', authController.showLoginPage);
router.get('/admin/login', authController.showAdminLoginPage);
router.get('/captcha', authController.getCaptcha);
router.post('/register', authController.registerUser);
router.post('/login', authController.loginUser);
router.post('/admin/login', authController.loginAdmin);
router.get('/logout', authController.logout);

module.exports = router;