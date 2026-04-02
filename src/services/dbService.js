const supabase = require('../config/supabase');

const logMessage = async (chatId, userId, message, role) => {
  if (!supabase) {
    console.error('[Error] Supabase client is not initialized. Skipping DB log.');
    return;
  }

  try {
    const { error } = await supabase
      .from('chat_logs')
      .insert([
        {
          chat_id: chatId,
          user_id: userId,
          message: message,
          role: role,
          created_at: new Date().toISOString(),
        }
      ]);

    if (error) {
      console.error('[Error] Supabase insertion error:', error.message);
    } else {
      console.log(`[Success] Logged ${role} message in database.`);
    }
  } catch (err) {
    console.error('[Error] DB log failed:', err.message);
  }
};

const getChatHistory = async (chatId, limit = 5) => {
  if (!supabase) return [];
  
  try {
    const { data, error } = await supabase
      .from('chat_logs')
      .select('role, message')
      .eq('chat_id', chatId)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) throw error;
    
    // Return them in ascending order for AI (oldest first)
    return data.reverse().map(row => ({
      role: row.role,
      content: row.message
    }));
  } catch (err) {
    console.error('[Error] Fetching history failed:', err.message);
    return [];
  }
};

module.exports = { logMessage, getChatHistory };
