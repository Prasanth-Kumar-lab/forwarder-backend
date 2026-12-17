const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getProfile,
  updateProfile,
  getSubscriptions,
  createSubscription,
  updateSubscription
} = require('../controllers/userController');

router.get('/profile', auth, getProfile);
router.put('/profile', auth, updateProfile);
router.get('/subscriptions', auth, getSubscriptions);
router.post('/subscriptions', auth, createSubscription);
router.put('/subscriptions/:id', auth, updateSubscription);

module.exports = router;
