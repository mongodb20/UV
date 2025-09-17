const express = require('express');
const router = express.Router();
const citizenController = require('../controllers/citizenController');
const { ensureCitizen } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/dashboard', ensureCitizen, citizenController.getDashboard);
router.post('/complaint', ensureCitizen, (req, res) => {
    upload(req, res, (err) => {
        if (err) {
            console.error(err);
            return res.status(400).send(err);
        }
        citizenController.createComplaint(req, res);
    });
});
router.post('/complaint/delete/:id', ensureCitizen, citizenController.deleteComplaint);

module.exports = router;