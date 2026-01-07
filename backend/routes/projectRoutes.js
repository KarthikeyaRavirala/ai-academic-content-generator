const express = require('express');
const { saveProject, getProject, getAllProjects, deleteProject } = require('../controllers/projectController');

const router = express.Router();

// Project management routes
router.post('/save', saveProject);
router.get('/:id', getProject);
router.get('/', getAllProjects);
router.delete('/:id', deleteProject);

module.exports = router;