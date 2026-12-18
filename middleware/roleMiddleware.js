
function adminOnly(req, res, next) {

    // Check whether user is an admin
    if (req.user.role !== "admin") {
        return res.status(403).json({
            message: "Access forbidden. Admins only."
        });
    }

    next();
}

module.exports = adminOnly;
