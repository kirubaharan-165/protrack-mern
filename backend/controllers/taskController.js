import Task from "../models/Task.js";

// GET all tasks for user
export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user._id }).sort({ position: 1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ msg: "Error fetching tasks" });
  }
};

// CREATE task
export const createTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;
    
    if (!title) {
      return res.status(400).json({ msg: "Title required" });
    }

    const maxPosition = await Task.findOne({ userId: req.user._id, status })
      .sort({ position: -1 });
    
    const position = maxPosition ? maxPosition.position + 1 : 0;

    const task = await Task.create({
      title,
      description,
      status,
      userId: req.user._id,
      position
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ msg: "Error creating task" });
  }
};

// UPDATE task
export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status, position } = req.body;

    const task = await Task.findById(id);
    if (!task) return res.status(404).json({ msg: "Task not found" });
    if (task.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ msg: "Not authorized" });
    }

    if (title) task.title = title;
    if (description !== undefined) task.description = description;
    if (status) task.status = status;
    if (position !== undefined) task.position = position;

    await task.save();
    res.json(task);
  } catch (error) {
    res.status(500).json({ msg: "Error updating task" });
  }
};

// DELETE task
export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    
    const task = await Task.findById(id);
    if (!task) return res.status(404).json({ msg: "Task not found" });
    if (task.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ msg: "Not authorized" });
    }

    await Task.findByIdAndDelete(id);
    res.json({ msg: "Task deleted" });
  } catch (error) {
    res.status(500).json({ msg: "Error deleting task" });
  }
};

// REORDER tasks
export const reorderTasks = async (req, res) => {
  try {
    const { tasks } = req.body;

    for (const task of tasks) {
      await Task.findByIdAndUpdate(task._id, { 
        status: task.status, 
        position: task.position 
      });
    }

    res.json({ msg: "Tasks reordered" });
  } catch (error) {
    res.status(500).json({ msg: "Error reordering tasks" });
  }
};
