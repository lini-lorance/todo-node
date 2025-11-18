const {TodoModel}=require("../models/todo.model")

module.exports.todoService = {
  getTodos: async () => {
    try {
      const response = await TodoModel.find();      
      if (!response) throw Error("failed to retrive todos");

      return response;

    } catch (error) {
      throw error;
    }
  },
  createTodo:async (data) => {
    try {
      const response = await TodoModel.create(data);
      if (!response) throw Error("failed to create todo");
      return response;
    } catch (error) {
      throw error;
    }
  },
    deleteTodo:async (id) => {
    try {
      const response = await TodoModel.findByIdAndDelete(id);
      if (!response) throw Error("failed to delete todo");
      return response;
    } catch (error) {
      throw error;
    }
  },
  getTodoById:async (id) => {
    try {
      const response = await TodoModel.findById(id);
      if (!response) throw Error("failed to retrieve todo");
      return response;
    } catch (error) {
      throw error;
    }
  },
};

