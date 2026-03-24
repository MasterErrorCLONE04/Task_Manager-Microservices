const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notification.controller');
const { authMiddleware } = require('../../../../shared/auth-middleware');

// Public route (called internally by other services)
router.post('/', notificationController.create);

// Protected routes (called by the frontend)
router.get('/', authMiddleware, notificationController.list);
router.patch('/:id/read', authMiddleware, notificationController.markRead);

module.exports = router;
