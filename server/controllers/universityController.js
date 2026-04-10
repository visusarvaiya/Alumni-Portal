const University = require('../models/University');

// @desc Get all universities
// @route GET /api/universities
const getUniversities = async (req, res) => {
    try {
        const universities = await University.find({}).sort({ createdAt: -1 });
        res.json(universities);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Add a university
// @route POST /api/universities
const addUniversity = async (req, res) => {
    const { name, location, website, contactEmail, logo } = req.body;

    try {
        const university = new University({
            name,
            location,
            website,
            contactEmail,
            logo
        });

        const createdUniversity = await university.save();
        res.status(201).json(createdUniversity);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc Update university
// @route PUT /api/universities/:id
const updateUniversity = async (req, res) => {
    const { name, location, website, contactEmail, logo, subscriptionStatus } = req.body;

    try {
        const university = await University.findById(req.params.id);

        if (university) {
            university.name = name || university.name;
            university.location = location || university.location;
            university.website = website || university.website;
            university.contactEmail = contactEmail || university.contactEmail;
            university.logo = logo || university.logo;
            university.subscriptionStatus = subscriptionStatus || university.subscriptionStatus;

            const updatedUniversity = await university.save();
            res.json(updatedUniversity);
        } else {
            res.status(404).json({ message: 'University not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc Delete university
// @route DELETE /api/universities/:id
const deleteUniversity = async (req, res) => {
    try {
        const university = await University.findById(req.params.id);

        if (university) {
            await university.deleteOne();
            res.json({ message: 'University removed' });
        } else {
            res.status(404).json({ message: 'University not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getUniversities,
    addUniversity,
    updateUniversity,
    deleteUniversity
};
