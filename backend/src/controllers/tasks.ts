import TaskModel from "src/models/task";

import type { RequestHandler } from "express";

export const getAllTasks: RequestHandler = async (req, res, next) => {
  try {
    const tasks = await TaskModel.find({}).populate("assignee").sort({ dateCreated: -1 }); // Sort tasks by creation date in descending order
    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
};
