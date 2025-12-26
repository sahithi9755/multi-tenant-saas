const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const controller = require('../controllers/taskController');

router.post('/projects/:projectId/tasks', auth, controller.createTask);

module.exports = router;