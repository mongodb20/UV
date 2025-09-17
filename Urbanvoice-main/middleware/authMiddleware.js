module.exports = {
    ensureCitizen: function(req, res, next) {
        if (req.session.userId && !req.session.isAdmin) {
            return next();
        }
        res.redirect('/login');
    },
    ensureAdmin: function(req, res, next) {
        if (req.session.userId && req.session.isAdmin) {
            return next();
        }
        res.redirect('/admin/login');
    }
};