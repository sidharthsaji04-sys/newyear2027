// Temporary connection test. Delete after it works.
import { submitMessage, getRandomMessage, getTotalMessages } from './database.js';

try {
  await submitMessage('Tester', 'Hello from my first connection!');
} catch (error) {
  console.warn('Insert:', error.message);
}
try {
  console.log('Random message:', await getRandomMessage());
  console.log('Total messages:', await getTotalMessages());
} catch (error) {
  console.error('Connection failed:', error.message);
}
