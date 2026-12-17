const User = require('../models/User');
const Subscription = require('../models/Subscription');

// Get user profile
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select('-password')
      .populate('subscription');
    
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update user profile
const updateProfile = async (req, res) => {
  try {
    const { name, phone, avatar } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, phone, avatar, updatedAt: Date.now() },
      { new: true, runValidators: true }
    ).select('-password').populate('subscription');

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user subscriptions
const getSubscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.find({ user: req.user._id })
      .sort({ createdAt: -1 });
    
    res.json(subscriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create subscription
const createSubscription = async (req, res) => {
  try {
    const { plan, features } = req.body;
    
    const subscription = new Subscription({
      user: req.user._id,
      plan,
      features,
      endDate: plan === 'free' ? null : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    });
    
    await subscription.save();
    
    // Update user with subscription
    await User.findByIdAndUpdate(req.user._id, { subscription: subscription._id });
    
    res.status(201).json(subscription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update subscription
const updateSubscription = async (req, res) => {
  try {
    const { plan, features, isActive } = req.body;
    
    const subscription = await Subscription.findByIdAndUpdate(
      req.params.id,
      { 
        plan, 
        features, 
        isActive,
        endDate: plan === 'free' ? null : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        updatedAt: Date.now()
      },
      { new: true, runValidators: true }
    );
    
    if (!subscription) {
      return res.status(404).json({ message: 'Subscription not found' });
    }
    
    res.json(subscription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  getSubscriptions,
  createSubscription,
  updateSubscription
};
