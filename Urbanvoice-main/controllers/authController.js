const bcrypt = require('bcryptjs');
const svgCaptcha = require('svg-captcha');
const User = require('../models/User');

exports.getCaptcha = (req, res) => {
    const captcha = svgCaptcha.create();
    req.session.captcha = captcha.text;
    res.type('svg');
    res.status(200).send(captcha.data);
};

exports.showLoginPage = (req, res) => {
    res.render('login', { title: 'Citizen Login' });
};

exports.showAdminLoginPage = (req, res) => {
    res.render('admin_login', { title: 'Admin Login' });
};

exports.registerUser = async (req, res) => {
    const { name, phone, password, confirm_password } = req.body;
    if (password !== confirm_password) {
        return res.status(400).send('Passwords do not match');
    }

    try {
        let user = await User.findOne({ phone });
        if (user) {
            return res.status(400).send('User already exists');
        }

        user = new User({ name, phone, password });
        await user.save();
        res.redirect('/login');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};

exports.loginUser = async (req, res) => {
    const { phone, password, captcha } = req.body;
    if (captcha.toLowerCase() !== req.session.captcha.toLowerCase()) {
        return res.status(400).send('Invalid CAPTCHA');
    }

    try {
        const user = await User.findOne({ phone });
        if (!user || !(await user.matchPassword(password))) {
            return res.status(400).send('Invalid credentials');
        }

        req.session.userId = user._id;
        req.session.userName = user.name;
        req.session.userPhone = user.phone;
        req.session.isAdmin = false;
        res.redirect('/citizen/dashboard');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};

exports.loginAdmin = (req, res) => {
    const { adminId, password, captcha } = req.body;
    if (captcha.toLowerCase() !== req.session.captcha.toLowerCase()) {
        return res.status(400).send('Invalid CAPTCHA');
    }

    if (adminId === process.env.ADMIN_ID && password === process.env.ADMIN_PASSWORD) {
        req.session.userId = process.env.ADMIN_ID; // Can be a static ID
        req.session.isAdmin = true;
        res.redirect('/admin/dashboard');
    } else {
        res.status(400).send('Invalid Admin Credentials');
    }
};

exports.logout = (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.redirect('/');
        }
        res.clearCookie('connect.sid');
        res.redirect('/');
    });
};