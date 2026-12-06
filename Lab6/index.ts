import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";
import model from "./model";

export default function Lab6(app) {
  const getStatus = (req, res) => {
    const states = ["disconnected", "connected", "connecting", "disconnecting"];
    const readyState = mongoose.connection.readyState;
    const configured = !!process.env.DATABASE_CONNECTION_STRING;
    res.json({
      mongo: readyState === 1,
      readyState,
      status: states[readyState],
      database: mongoose.connection.name,
      databaseConnectionString: configured ? "set" : "not set",
      ...(configured
        ? {}
        : { note: "DATABASE_CONNECTION_STRING not set; using local MongoDB" }),
    });
  };
  const findTodos = async (req, res) => {
    const { completed } = req.query;
    const filter = completed !== undefined ? { completed: completed === "true" } : {};
    const todos = await model.find(filter);
    res.json(todos);
  };
  const findTodoById = async (req, res) => {
    const todo = await model.findById(req.params.id);
    res.json(todo);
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
  app.get("/lab6/todos/:id", findTodoById);
  app.post("/lab6/todos", createTodo);
  app.put("/lab6/todos/:id", updateTodo);
  app.delete("/lab6/todos/:id", deleteTodo);
}