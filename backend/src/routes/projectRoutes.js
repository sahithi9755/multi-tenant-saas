const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const controller = require('../controllers/projectController');

router.post('/projects', auth, controller.createProject);
router.get('/projects', auth, controller.listProjects);

module.exports = router;