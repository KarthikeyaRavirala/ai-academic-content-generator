const express = require('express');
const { generateAcademicContent } = require('../controllers/contentController');
const { validateProjectInput } = require('../middleware/validation');

const router = express.Router();

// Route to generate academic content
router.post('/generate', validateProjectInput, generateAcademicContent);

module.exports = router;