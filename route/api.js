import express from "express";
import * as dreamController from "../controller/dreamController.js";

const api = express.Router();

api.get("/dream", dreamController.listDream);           
api.post("/dream", dreamController.createDream);        
api.put("/dream/:id", dreamController.updateDream);     
api.delete("/dream/:id", dreamController.deleteDream);  

export default api;
