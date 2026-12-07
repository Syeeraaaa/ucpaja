const allowRoles = (...roles) => (req, res, next) => {
    if (!roles.includes(req.user.role)) {
        return res.status(403).json({ success: false, message: 'Anda tidak punya hak akses' });
    }
    next();
};

module.exports = allowRoles;