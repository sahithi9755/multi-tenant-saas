const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');
const controller = require('../controllers/userController');

router.post('/tenants/:tenantId/users', auth, role(['tenant_admin']), controller.addUser);
router.get('/tenants/:tenantId/users', auth, controller.listUsers);

module.exports = router;