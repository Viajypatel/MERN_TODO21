const Todo = require("../models/todoModel");
const { createSchema } = require("../validator/todo.validation");
const { createTodoService } = require("../services/todo.service");

// ----------------- CREATE TODO -----------------
exports.createTodo = async (req, res) => {
  try {
    // Validate request body
    const { error } = createSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    const { title, description } = req.body;
    const userId = req.user.id; // From JWT

    // Create todo
    const todo = await createTodoService({ title, description, userId });
    if (!todo) {
      return res.status(400).json({ message: "Failed to create todo" });
    }

    res.status(201).json({
      success: true,
      message: "Todo created successfully",
      data: todo,
    });
  } catch (err) {
    console.error("Create Todo Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ----------------- GET TODOS -----------------
exports.getTodos = async (req, res) => {
  try {
    const userId = req.user.id; // From JWT

    // Fetch only todos belonging to this user
    const todos = await Todo.find({ user: userId });
    res.status(200).json(todos);
  } catch (err) {
    console.error("Get Todos Error:", err);
    res.status(500).json({ message: "Server error while fetching todos", error: err.message });
  }
};

// ----------------- UPDATE TODO -----------------
exports.updateTodo = async (req, res) => {
  try {
    const { title, description, completed } = req.body;
    const todoId = req.params.id;

    const todo = await Todo.findById(todoId);
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    // Check ownership
    if (todo.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    // Update fields
    todo.title = title || todo.title;
    todo.description = description || todo.description;
    todo.completed = completed !== undefined ? completed : todo.completed;

    await todo.save();

    res.status(200).json({ message: "Todo updated successfully", todo });
  } catch (err) {
    console.error("Update Todo Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ----------------- DELETE TODO -----------------
exports.deleteTodo = async (req, res) => {
  try {
    const todoId = req.params.id;

    const todo = await Todo.findById(todoId);
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    // Check ownership
    if (todo.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    await todo.deleteOne();

    res.status(200).json({ message: "Todo deleted successfully" });
  } catch (err) {
    console.error("Delete Todo Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
