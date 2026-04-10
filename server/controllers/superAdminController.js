const SuperAdmin = require('../models/SuperAdmin');
const University = require('../models/University');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @desc Auth super admin & get token
// @route POST /api/superadmin/login
const loginSuperAdmin = async (req, res) => {
    const { email, password } = req.body;

    // For initial setup, if no admin exists, create one
    const adminCount = await SuperAdmin.countDocuments();
    if (adminCount === 0) {
        await SuperAdmin.create({
            name: "Default Admin",
            email: "admin@alumni.com",
            password: "password123"
        });
        console.log("Seed admin created: admin@alumni.com / password123");
    }

    const admin = await SuperAdmin.findOne({ email });

    if (admin && (await admin.comparePassword(password))) {
        res.json({
            _id: admin._id,
            name: admin.name,
            email: admin.email,
            token: generateToken(admin._id),
        });
    } else {
        res.status(401).json({ message: 'Invalid email or password' });
    }
};

// @desc Get dashboard stats
// @route GET /api/superadmin/stats
const getDashboardStats = async (req, res) => {
    const universityCount = await University.countDocuments();
    // Placeholder for other global stats
    res.json({
        totalUniversities: universityCount,
        totalAlumni: 0, 
        activeSubscriptions: universityCount, // simplified
        pendingRequests: 0
    });
};

module.exports = { loginSuperAdmin, getDashboardStats };
