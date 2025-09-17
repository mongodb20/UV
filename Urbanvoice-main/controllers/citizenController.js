const { formatDistanceToNow } = require('date-fns');
const Complaint = require('../models/Complaint');
const User = require('../models/User');

exports.getDashboard = async (req, res) => {
    try {
        const user = await User.findById(req.session.userId);
        const complaints = await Complaint.find({ citizen: req.session.userId }).sort({ date: -1 });
        const complaintsWithTime = complaints.map(c => ({
            ...c.toObject(),
            timeAgo: formatDistanceToNow(new Date(c.date), { addSuffix: true })
        }));

        res.render('citizen_dashboard', {
            title: 'Dashboard',
            user,
            complaints: complaintsWithTime
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.createComplaint = async (req, res) => {
    try {
        const { complaintName, complaintType, address, description } = req.body;
        const complaintNumber = `UV-${Date.now()}`;
        const user = await User.findById(req.session.userId);

        const newComplaint = new Complaint({
            complaintNumber,
            citizen: req.session.userId,
            citizenName: user.name,
            citizenPhone: user.phone,
            complaintName,
            complaintType,
            address,
            description,
            imageUrl: req.file ? `/uploads/${req.file.filename}` : null
        });

        await newComplaint.save();
        res.redirect('/citizen/dashboard');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.deleteComplaint = async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id);
        if (!complaint) {
            return res.status(404).send('Complaint not found');
        }
        if (complaint.citizen.toString() !== req.session.userId) {
            return res.status(401).send('Not authorized');
        }
        await complaint.remove();
        res.redirect('/citizen/dashboard');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};