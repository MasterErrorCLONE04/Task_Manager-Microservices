const { getSupabase } = require('../../../../shared/supabase');

const create = async (req, res) => {
  try {
    const { user_id, type, message } = req.body;

    if (!user_id || !type || !message) {
      return res.status(400).json({ error: 'user_id, type y message son requeridos' });
    }

    const supabase = getSupabase();

    const { data: notification, error } = await supabase
      .from('notifications')
      .insert({ user_id, type, message })
      .select()
      .single();

    if (error) {
      console.error('CreateNotification error:', error);
      return res.status(500).json({ error: 'Error al crear notificación' });
    }

    console.log(`📨 [${type}] ${message}`);

    res.status(201).json({ notification });
  } catch (error) {
    console.error('CreateNotification error:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const list = async (req, res) => {
  try {
    const supabase = getSupabase();

    const { data: notifications, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', req.user.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('ListNotifications error:', error);
      return res.status(500).json({ error: 'Error al obtener notificaciones' });
    }

    res.json({ notifications });
  } catch (error) {
    console.error('ListNotifications error:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const markRead = async (req, res) => {
  try {
    const { id } = req.params;
    const supabase = getSupabase();

    const { data: notification, error } = await supabase
      .from('notifications')
      .update({ read: true })
      .eq('id', id)
      .eq('user_id', req.user.id)
      .select()
      .single();

    if (error) {
      console.error('MarkRead error:', error);
      return res.status(500).json({ error: 'Error al marcar notificación' });
    }

    if (!notification) {
      return res.status(404).json({ error: 'Notificación no encontrada' });
    }

    res.json({ notification });
  } catch (error) {
    console.error('MarkRead error:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

module.exports = { create, list, markRead };
