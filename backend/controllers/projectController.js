import Project from "../models/Project.js";
import Notification from "../models/Notification.js";

export const createProject = async (req, res) => {
  try {
    const project = await Project.create({ ...req.body, createdBy: req.user._id, teamMembers: [req.user._id] });
    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getProjects = async (req, res) => {
  try {
    const { skills, search } = req.query;
    let query = { status: "Open" };
    if (skills) query.requiredSkills = { $in: skills.split(",") };
    if (search) query.title = { $regex: search, $options: "i" };
    
    const projects = await Project.find(query).populate("createdBy", "name");
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const requestToJoin = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    project.joinRequests.push({ userId: req.user._id });
    await project.save();
    
    // Notify Owner
    await Notification.create({
      userId: project.createdBy,
      message: `${req.user.name} requested to join your project: ${project.title}`
    });
    
    res.json({ message: "Request sent" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};