const Complaint = require('../models/Complaint');

exports.getDashboard = async (req, res) => {
    try {
        const { status, phone } = req.query;
        let query = { status: { $ne: 'Resolved' } };

        if (status) query.status = status;
        if (phone) query.citizenPhone = { $regex: phone, $options: 'i' };

        const allComplaints = await Complaint.find(query).sort({ date: -1 });
        const totalComplaints = await Complaint.countDocuments();
        const resolvedComplaints = await Complaint.countDocuments({ status: 'Resolved' });
        const onProgressComplaints = await Complaint.countDocuments({ status: 'On Progress' });
        
        res.render('admin_dashboard', {
            title: 'Admin Dashboard',
            complaints: allComplaints,
            stats: {
                total: totalComplaints,
                resolved: resolvedComplaints,
                onProgress: onProgressComplaints
            }
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.updateStatus = async (req, res) => {
    try {
        await Complaint.findByIdAndUpdate(req.params.id, { status: req.body.status });
        res.redirect('/admin/dashboard');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.getResolvedComplaints = async (req, res) => {
    try {
        const resolved = await Complaint.find({ status: 'Resolved' }).sort({ date: -1 });
        res.json(resolved);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
};