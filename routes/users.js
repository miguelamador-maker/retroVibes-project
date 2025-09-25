const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { isLoggedIn } = require('../middleware/auth');

router.get('/', isLoggedIn, userController.showDashboard);
router.get('/edit', isLoggedIn, userController.showEditForm);
router.post('/edit', isLoggedIn, userController.updateUser);

module.exports = router;