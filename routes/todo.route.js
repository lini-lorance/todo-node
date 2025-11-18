const express = require("express");
const router = express.Router();
const { todoController } = require("../controllers/todo.controller");
const {
  validationMiddleware,
} = require("../middlewares/validation.middleware");
const {
  authenticationMiddleware,
} = require("../middlewares/authentication.middleware");

router.get(
  "/",
  authenticationMiddleware.authenticated,
  authenticationMiddleware.valilateRole(["user","admin"]),
  todoController.getTodos
);

router.post(
  "/create",
  authenticationMiddleware.authenticated,
  authenticationMiddleware.valilateRole(["user"]),
  validationMiddleware.createTodo,
  todoController.createTodo
);

router.delete("/delete/:id", todoController.deleteTodo);

router.get("/:id", todoController.getTodoById);

module.exports.todoRoutes = router;
