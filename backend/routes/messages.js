import express from 'express';
import Message from '../models/Message.js';

const router = express.Router();

// Get all conversations (grouped by wa_id)
router.get('/conversations', async (req, res) => {
  try {
    const conversations = await Message.aggregate([
      {
        $group: {
          _id: '$wa_id',
          profile_name: { $first: '$profile_name' },
          lastMessage: { $last: '$text' },
          lastTimestamp: { $last: '$timestamp' },
          unreadCount: {
            $sum: {
              $cond: [
                { $and: [{ $eq: ['$is_outgoing', false] }, { $ne: ['$status', 'read'] }] },
                1,
                0
              ]
            }
          },
          messageCount: { $sum: 1 }
        }
      },
      {
        $sort: { lastTimestamp: -1 }
      }
    ]);

    res.json(conversations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get messages for a specific conversation
router.get('/conversations/:wa_id/messages', async (req, res) => {
  try {
    const { wa_id } = req.params;
    const messages = await Message.find({ wa_id })
      .sort({ timestamp: 1 });
    
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Send a new message
router.post('/messages', async (req, res) => {
  try {
    const { wa_id, text, profile_name } = req.body;
    
    if (!wa_id || !text) {
      return res.status(400).json({ error: 'wa_id and text are required' });
    }

    const message = new Message({
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      from: 'business_account', // This represents the business account sending
      wa_id,
      profile_name: profile_name || 'Unknown',
      text,
      timestamp: Math.floor(Date.now() / 1000).toString(),
      status: 'sent',
      conversation_id: `conv_${wa_id}`,
      is_outgoing: true
    });

    await message.save();
    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update message status
router.patch('/messages/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const message = await Message.findOneAndUpdate(
      { $or: [{ id }, { meta_msg_id: id }] },
      { status, updatedAt: new Date() },
      { new: true }
    );
    
    if (!message) {
      return res.status(404).json({ error: 'Message not found' });
    }
    
    res.json(message);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
