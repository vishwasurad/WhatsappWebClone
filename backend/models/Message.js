import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  from: {
    type: String,
    required: true
  },
  wa_id: {
    type: String,
    required: true
  },
  profile_name: {
    type: String,
    default: ''
  },
  text: {
    type: String,
    required: true
  },
  timestamp: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['sent', 'delivered', 'read', 'pending'],
    default: 'pending'
  },
  type: {
    type: String,
    default: 'text'
  },
  conversation_id: {
    type: String,
    required: true
  },
  meta_msg_id: String,
  is_outgoing: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for efficient queries
messageSchema.index({ wa_id: 1, timestamp: 1 });
messageSchema.index({ id: 1 });
messageSchema.index({ meta_msg_id: 1 });

export default mongoose.model('ProcessedMessage', messageSchema);
