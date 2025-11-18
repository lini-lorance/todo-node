const { todoService } = require("../services/todo.service");

module.exports.todoController = {
  getTodos: async (req, res) => {
    try {
      const todos = await todoService.getTodos();
      if (todos) {
        res.status(200).json({
          success: true,
          message: "successfully retrieved",
          data: todos,
        });
      } else {
        res.status(400).json({
          success: false,
          message: "failed to retrive",
          error,
        });
      }
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "failed to retrive",
        error,
      });
    }
  },
  createTodo: async (req, res) => {
    try {
      const todo = await todoService.createTodo(req.body);
      if (todo) {
        res.status(201).json({
          success: true,
          message: "successfully created",
          data: todo,
        });
      } else {
        res.status(400).json({
          success: false,
          message: "failed to created",
          error,
        });
      }
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "failed to created",
        error,
      });
    }
  },
  deleteTodo: async (req, res) => {
    try {
      const { id } = req.params;

      const deletedTodo = await todoService.deleteTodo(id);

      if (!deletedTodo) {
        return res.status(404).json({
          success: false,
          message: "Todo not found",
        });
      }

      res.status(200).json({
        success: true,
        message: "Todo deleted successfully",
        data: deletedTodo,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Server error",
        error,
      });
    }
  },
  getTodoById: async (req, res) => {
    try {
      const { id } = req.params;

      const todo = await todoService.getTodoById(id);

      if (!todo) {
        return res.status(404).json({
          success: false,
          message: "Todo not found",
        });
      }

      res.status(200).json({
        success: true,
        message: "Todo retrieve successfully",
        data: todo,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Server error",
        error,
      });
    }
  },
};
