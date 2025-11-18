import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String },
  demoUrl: { type: String },
  github: { type: String },
  tags: [String],
  createdAt: { type: Date, default: Date.now }
});

const Project = mongoose.model("Project", projectSchema);
export default Project;
