const express = require('express');
const router = express.Router();
const { 
    getUniversities, 
    addUniversity, 
    updateUniversity, 
    deleteUniversity 
} = require('../controllers/universityController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, getUniversities)
    .post(protect, addUniversity);

router.route('/:id')
    .put(protect, updateUniversity)
    .delete(protect, deleteUniversity);

module.exports = router;
