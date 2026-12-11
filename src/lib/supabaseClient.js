// app/lib/supabaseClient.js
import { createClient } from '@supabase/supabase-js';

//
// =======================
// CONFIGURACIÓN SUPABASE
// =======================
//

const supabaseUrl = 'https://qfxxspgxsvlbsbeosqgu.supabase.co';
const supabaseAnonKey = 'sb_publishable_MHwQqLk6xwTwRKPT0BFUKg_u67pLrCL';

/**
 * 💡 SOLUCIÓN PARA SEPARAR SESIONES:
 * Creamos dos clientes con diferentes 'storageKey'. 
 * Esto hace que el navegador guarde los tokens en lugares distintos.
 */

// Cliente para Trabajadores (Microsoft / Azure) - Usará el nombre por defecto o uno específico
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storageKey: 'sb-worker-session', // Llave única para trabajadores
    persistSession: true,
    autoRefreshToken: true,
  }
});

// Cliente para Clientes (Google / Customer Portal)
export const supabaseGoogle = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storageKey: 'sb-customer-session', // Llave única para clientes externos
    persistSession: true,
    autoRefreshToken: true,
  }
});

//
// =======================
// AUTH (SOLO AZURE / TRABAJADORES)
// =======================
//

// 🔐 Login con Microsoft Entra ID (Azure)
export async function signInWithAzure() {
  // Usa la instancia 'supabase' (Trabajadores)
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'azure',
  });

  if (error) {
    console.error('❌ Error login Azure:', error);
    throw error;
  }
}

// 👤 Obtener user autenticado (Google)
export async function getCurrentUser() {
  const { data, error } = await supabaseGoogle.auth.getUser();

  if (error) {
    if (error.message.includes('Auth session missing')) {
      return null;
    }
    console.error('❌ Error fetching user:', error);
    return null;
  }

  if (!data?.user) return null;

  const user = data.user;
  const email =
    user.email ||
    user.user_metadata?.email ||
    user.user_metadata?.preferred_username ||
    null;

  const provider = user.app_metadata?.provider;

  // Permitimos auth con Google
  const isGoogle = provider === 'google';

  if (!isGoogle) {
    console.warn('🚫 Acceso denegado: Solo se permite Google', { email, provider });
    await supabaseGoogle.auth.signOut();
    return null;
  }

  return {
    id: user.id,
    email,
    provider,
    raw: user,
  };
}

// 🔁 Escuchar cambios de sesión
export function subscribeToAuthState(callback) {
  const {
    data: { subscription },
  } = supabaseGoogle.auth.onAuthStateChange((event, session) => {
    callback(event, session);
  });

  return subscription;
}

// 🔑 Obtener access_token JWT de la sesión activa
export async function getAuthToken() {
  try {
    const { data: { session }, error } = await supabaseGoogle.auth.getSession();
    if (error || !session) return null;
    return session.access_token || null;
  } catch (err) {
    return null;
  }
}

// 🚪 Logout (Google)
export async function signOut() {
  const { error } = await supabaseGoogle.auth.signOut();
  if (error) {
    console.error('❌ Error al close sesión:', error);
  }
}

//
// =======================
// DATA
// =======================
//

export async function saveAuditToSupabase({ audit_content, user }) {
  if (!user?.id) {
    console.warn('⚠️ Auditoría sin user válido');
    return { data: null, error: 'NO_USER' };
  }

  const { data, error } = await supabase
    .from('auditorias')
    .insert([
      {
        audit_content: JSON.stringify(audit_content),
        user_id: user.id,
        user_email: user.email,
        provider: user.provider,
      },
    ])
    .select();

  if (error) {
    console.error('❌ Error saving audit:', error);
    return { data: null, error };
  }

  return { data, error: null };
}

//
// =======================
// AX CHAT HISTORY
// =======================
//

// 📥 Fetch list of chats for sidebar
export async function fetchChatList(userId) {
  if (!userId) return [];
  
  const { data, error } = await supabaseGoogle
    .from('AX_chat')
    .select('id, role, created_at')
    .eq('user_id', userId)
    .order('id', { ascending: false });
    
  if (error) {
    console.error('❌ Error fetching chat list:', error);
    return [];
  }
  
  return data || [];
}

// 📥 Fetch specific chat messages
export async function fetchChatMessages(chatId) {
  if (!chatId) return [];
  
  const { data, error } = await supabaseGoogle
    .from('AX_chat')
    .select('content')
    .eq('id', chatId)
    .single();
    
  if (error) {
    console.error('❌ Error fetching chat messages:', error);
    return [];
  }
  
  if (data && data.content) {
    try {
      return JSON.parse(data.content);
    } catch (e) {
      console.error('❌ Error parsing chat history JSON:', e);
      return [];
    }
  }
  
  return [];
}

// 📤 Create new chat history
export async function createChatHistory(userId, messagesArray) {
  if (!userId || !messagesArray || messagesArray.length === 0) return null;
  
  const contentString = JSON.stringify(messagesArray);
  
  // Usamos el primer mensaje del usuario como título y lo truncamos a 30 caracteres
  const firstUserMessage = messagesArray.find(m => m.role === 'user')?.content || 'New Chat';
  const title = firstUserMessage.length > 30 ? firstUserMessage.substring(0, 30) + '...' : firstUserMessage;

  const { data, error } = await supabaseGoogle
    .from('AX_chat')
    .insert([{ user_id: userId, role: title, content: contentString }])
    .select('id')
    .single();
    
  if (error) {
    console.error('❌ Error creating chat history:', error);
    return null;
  }
  
  return data?.id;
}

// 📤 Update existing chat history
export async function updateChatHistory(chatId, messagesArray) {
  if (!chatId || !messagesArray) return;
  
  const contentString = JSON.stringify(messagesArray);

  const { error } = await supabaseGoogle
    .from('AX_chat')
    .update({ content: contentString })
    .eq('id', chatId);
    
  if (error) {
    console.error('❌ Error updating chat history:', error);
  }
}

// ✏️ Rename chat history
export async function renameChatHistory(chatId, newTitle) {
  if (!chatId || !newTitle?.trim()) return false;

  const { error } = await supabaseGoogle
    .from('AX_chat')
    .update({ role: newTitle.trim().slice(0, 60) })
    .eq('id', chatId);

  if (error) {
    console.error('❌ Error renaming chat history:', error);
    return false;
  }

  return true;
}

// 🗑️ Delete chat history
export async function deleteChatHistory(chatId) {
  if (!chatId) return false;

  const { error } = await supabaseGoogle
    .from('AX_chat')
    .delete()
    .eq('id', chatId);

  if (error) {
    console.error('❌ Error deleting chat history:', error);
    return false;
  }

  return true;
}