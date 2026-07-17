import express from "express";
import * as controller from "./user.controller.js";
import * as middleware from "./user.middleware.js";

const app = express.Router();

app.post("/register", middleware.isValidRegister, controller.regCon);
app.post("/login", middleware.isValidLogin, controller.loginController);

export default app;