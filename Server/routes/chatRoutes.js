const express = require('express');
const router = express.Router();
const { getConversation, sendMessage, getMyConversations } = require('../controllers/chatController');
const { protect } = require('../middleware/auth');

router.get('/conversations', protect, getMyConversations);
router.get('/:userId', protect, getConversation);
router.post('/', protect, sendMessage);

module.exports = router;
