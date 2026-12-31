// All database queries live here.
import { supabase } from './supabase.js';

// async/await: wait for the server's reply without freezing the page.
// Supabase returns { data, error } instead of crashing, so always check error.

export async function submitMessage(name, message) {
  const author_name = name.trim();
  const text = message.trim();
  if (!author_name || author_name.length > 50) throw new Error('Enter a name (up to 50 characters).');
  if (text.length < 3 || text.length > 200) throw new Error('Write 3 to 200 characters.');

  // SQL: INSERT INTO messages (author_name, message) VALUES (...)
  const { error } = await supabase.from('messages').insert({ author_name, message: text });
  if (error?.code === '23505') throw new Error('That message is already on the wall.');
  if (error) throw error;
}

export async function getMessages() {
  // SQL: SELECT ... ORDER BY created_at DESC LIMIT 200 (RLS adds WHERE is_approved)
  const { data, error } = await supabase
    .from('messages')
    .select('id, author_name, message')
    .order('created_at', { ascending: false })
    .limit(200);
  if (error) throw error;
  return data;
}

export async function getRandomMessage() {
  const rows = await getMessages();
  return rows[Math.floor(Math.random() * rows.length)] ?? null; // null if empty
}

export async function getTotalMessages() {
  // head: true means "send only the count, no rows"
  const { count, error } = await supabase
    .from('messages')
    .select('id', { count: 'exact', head: true });
  if (error) throw error;
  return count;
}
