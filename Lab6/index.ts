import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";
import model from "./model";

// Lab 6: connection status (6.2.2) and todos CRUD with Mongoose (6.2.5)
export default function Lab6(app) {
  // readyState: 0 disconnected, 1 connected, 2 connecting, 3 disconnecting
  const getStatus = (req, res) => {
    const states = ["disconnected", "connected", "connecting", "disconnecting"];
    const readyState = mongoose.connection.readyState;
    res.json({
      readyState,
      status: states[readyState],
      database: mongoose.connection.name,
    });
  };
  const findTodos = async (req, res) => {
    const { completed } = req.query;
    const filter = completed !== undefined ? { completed: completed === "true" } : {};
    const todos = await model.find(filter);
    res.json(todos);
  };
  const createTodo = async (req, res) => {
    const todo = await model.create({ ...req.body, _id: uuidv4() });
    res.json(todo);
  };
  const updateTodo = async (req, res) => {
    const status = await model.updateOne({ _id: req.params.id }, { $set: req.body });
    res.json(status);
  };
  const deleteTodo = async (req, res) => {
    const status = await model.deleteOne({ _id: req.params.id });
    res.json(status);
  };

  app.get("/lab6/status", getStatus);
  app.get("/lab6/todos", findTodos);
  app.post("/lab6/todos", createTodo);
  app.put("/lab6/todos/:id", updateTodo);
  app.delete("/lab6/todos/:id", deleteTodo);
}
