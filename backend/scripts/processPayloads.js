import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from '../config/database.js';
import Message from '../models/Message.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const processAllPayloads = async () => {
  try {
    // Path to payloads directory
    const payloadsDir = path.join(__dirname, '../../payloads');
    
    // Check if payloads directory exists
    if (!fs.existsSync(payloadsDir)) {
      console.log('Payloads directory not found. Skipping payload processing.');
      return;
    }
    
    const files = fs.readdirSync(payloadsDir);

    console.log('Processing payload files...');

    for (const file of files) {
      if (file.endsWith('.json')) {
        console.log(`Processing ${file}...`);
        
        const filePath = path.join(payloadsDir, file);
        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

        if (file.includes('message')) {
          await processMessagePayload(data);
        } else if (file.includes('status')) {
          await processStatusPayload(data);
        }
      }
    }

    console.log('All payloads processed successfully!');
  } catch (error) {
    console.error('Error processing payloads:', error);
    throw error;
  }
};

const processPayloads = async () => {
  try {
    // Connect to database
    await connectDB();
    await processAllPayloads();
    process.exit(0);
  } catch (error) {
    console.error('Error processing payloads:', error);
    process.exit(1);
  }
};

const processMessagePayload = async (payload) => {
  try {
    const entry = payload.metaData.entry[0];
    const change = entry.changes[0];
    const value = change.value;

    if (value.messages) {
      for (const message of value.messages) {
        const contact = value.contacts?.find(c => c.wa_id === message.from);
        
        const messageDoc = {
          id: message.id,
          from: message.from,
          wa_id: message.from,
          profile_name: contact?.profile?.name || 'Unknown',
          text: message.text?.body || '',
          timestamp: message.timestamp,
          type: message.type,
          conversation_id: `conv_${message.from}`,
          is_outgoing: false,
          status: 'received'
        };

        // Use upsert to avoid duplicates
        await Message.findOneAndUpdate(
          { id: message.id },
          messageDoc,
          { upsert: true, new: true }
        );

        console.log(`Processed message: ${message.id}`);
      }
    }
  } catch (error) {
    console.error('Error processing message payload:', error);
  }
};

const processStatusPayload = async (payload) => {
  try {
    const entry = payload.metaData.entry[0];
    const change = entry.changes[0];
    const value = change.value;

    if (value.statuses) {
      for (const status of value.statuses) {
        // Update message status using either id or meta_msg_id
        const result = await Message.findOneAndUpdate(
          { 
            $or: [
              { id: status.id },
              { meta_msg_id: status.meta_msg_id },
              { id: status.meta_msg_id }
            ]
          },
          { 
            status: status.status,
            meta_msg_id: status.meta_msg_id,
            updatedAt: new Date()
          },
          { new: true }
        );

        if (result) {
          console.log(`Updated message status: ${status.id} -> ${status.status}`);
        } else {
          console.log(`No message found for status update: ${status.id}`);
        }
      }
    }
  } catch (error) {
    console.error('Error processing status payload:', error);
  }
};

// Run the script only if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  processPayloads();
}
