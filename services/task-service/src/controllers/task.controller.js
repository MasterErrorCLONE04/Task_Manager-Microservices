const { getSupabase } = require('../../../../shared/supabase');
const { notify } = require('../../../../shared/notify');

const getTasks = async (req, res) => {
  try {
    const supabase = getSupabase();

    const { data: tasks, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('user_id', req.user.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('GetTasks error:', error);
      return res.status(500).json({ error: 'Error al obtener tareas' });
    }

    res.json({ tasks });
  } catch (error) {
    console.error('GetTasks error:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const createTask = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'El título es requerido' });
    }

    const supabase = getSupabase();

    const { data: task, error } = await supabase
      .from('tasks')
      .insert({
        user_id: req.user.id,
        title,
        description: description || null,
        status: 'pending'
      })
      .select()
      .single();

    if (error) {
      console.error('CreateTask error:', error);
      return res.status(500).json({ error: 'Error al crear tarea' });
    }

    // Notify
    await notify(req.user.id, 'task_created', `Nueva tarea creada: "${title}"`);

    res.status(201).json({ message: 'Tarea creada exitosamente', task });
  } catch (error) {
    console.error('CreateTask error:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    const supabase = getSupabase();

    // Verify ownership
    const { data: existing } = await supabase
      .from('tasks')
      .select('id, title')
      .eq('id', id)
      .eq('user_id', req.user.id)
      .single();

    if (!existing) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    const updateData = { updated_at: new Date().toISOString() };
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (status !== undefined) updateData.status = status;

    const { data: task, error } = await supabase
      .from('tasks')
      .update(updateData)
      .eq('id', id)
      .eq('user_id', req.user.id)
      .select()
      .single();

    if (error) {
      console.error('UpdateTask error:', error);
      return res.status(500).json({ error: 'Error al actualizar tarea' });
    }

    // Notify on completion
    if (status === 'completed') {
      await notify(req.user.id, 'task_completed', `Tarea completada: "${task.title}"`);
    }

    res.json({ message: 'Tarea actualizada exitosamente', task });
  } catch (error) {
    console.error('UpdateTask error:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const supabase = getSupabase();

    // Verify ownership and get title for notification
    const { data: existing } = await supabase
      .from('tasks')
      .select('id, title')
      .eq('id', id)
      .eq('user_id', req.user.id)
      .single();

    if (!existing) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id)
      .eq('user_id', req.user.id);

    if (error) {
      console.error('DeleteTask error:', error);
      return res.status(500).json({ error: 'Error al eliminar tarea' });
    }

    // Notify
    await notify(req.user.id, 'task_deleted', `Tarea eliminada: "${existing.title}"`);

    res.json({ message: 'Tarea eliminada exitosamente' });
  } catch (error) {
    console.error('DeleteTask error:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };
