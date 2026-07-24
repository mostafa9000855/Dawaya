const Message = require('../models/Message');

const setupSocket = (io) => {
  io.on('connection', (socket) => {
    console.log(`[Dawaya Socket] Client Connected: ${socket.id}`);

    socket.on('join_chat', ({ userId }) => {
      socket.join(`user_${userId}`);
      console.log(`[Dawaya Socket] User ${userId} joined room user_${userId}`);
    });

    socket.on('send_message', async (data) => {
      const { senderId, receiverId, content, pharmacyId, attachments } = data;
      try {
        const message = await Message.create({
          senderId,
          receiverId,
          pharmacyId,
          content,
          attachments: attachments || []
        });

        await message.populate('senderId', 'name avatar role');

        io.to(`user_${receiverId}`).emit('receive_message', message);
        socket.emit('message_sent', message);
      } catch (err) {
        console.error('[Dawaya Socket Error]', err);
      }
    });

    socket.on('order_status_update', ({ orderId, userId, newStatus }) => {
      io.to(`user_${userId}`).emit('order_updated', { orderId, status: newStatus });
    });

    socket.on('disconnect', () => {
      console.log(`[Dawaya Socket] Client Disconnected: ${socket.id}`);
    });
  });
};

module.exports = setupSocket;
