const Message = require('../models/Message');

exports.getConversation = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const myId = req.user.id;

    const messages = await Message.find({
      $or: [
        { senderId: myId, receiverId: userId },
        { senderId: userId, receiverId: myId }
      ]
    }).sort({ createdAt: 1 });

    // Mark as read
    await Message.updateMany(
      { senderId: userId, receiverId: myId, isRead: false },
      { isRead: true }
    );

    res.status(200).json({ success: true, messages });
  } catch (error) {
    next(error);
  }
};

exports.sendMessage = async (req, res, next) => {
  try {
    const { receiverId, content, pharmacyId, attachments } = req.body;
    const message = await Message.create({
      senderId: req.user.id,
      receiverId,
      content,
      pharmacyId,
      attachments: attachments || []
    });

    await message.populate('senderId', 'name avatar role');
    res.status(201).json({ success: true, message });
  } catch (error) {
    next(error);
  }
};

exports.getMyConversations = async (req, res, next) => {
  try {
    const myId = req.user.id;
    // Get unique conversations
    const messages = await Message.find({
      $or: [{ senderId: myId }, { receiverId: myId }]
    })
      .sort({ createdAt: -1 })
      .populate('senderId', 'name avatar role')
      .populate('receiverId', 'name avatar role');

    const seen = new Set();
    const conversations = [];
    for (const msg of messages) {
      const otherId = msg.senderId._id.toString() === myId.toString()
        ? msg.receiverId._id.toString()
        : msg.senderId._id.toString();
      if (!seen.has(otherId)) {
        seen.add(otherId);
        conversations.push({
          participant: msg.senderId._id.toString() === myId.toString() ? msg.receiverId : msg.senderId,
          lastMessage: msg.content,
          lastMessageTime: msg.createdAt,
          isRead: msg.isRead
        });
      }
    }

    res.status(200).json({ success: true, conversations });
  } catch (error) {
    next(error);
  }
};
