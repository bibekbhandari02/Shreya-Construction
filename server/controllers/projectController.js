const Project = require('../models/Project');
const { cloudinary } = require('../config/cloudinary');

/**
 * @desc    Get all projects with optional filtering and pagination
 * @route   GET /api/projects
 * @access  Public
 */
const getProjects = async (req, res, next) => {
  try {
    const { category, status, featured, page = 1, limit = 12, search } = req.query;

    const filter = {};
    if (category && category !== 'All') filter.category = category;
    if (status) filter.status = status;
    if (featured === 'true') filter.featured = true;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);
    const total = await Project.countDocuments(filter);
    const projects = await Project.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    res.status(200).json({
      success: true,
      count: projects.length,
      total,
      totalPages: Math.ceil(total / Number(limit)),
      currentPage: Number(page),
      data: projects,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single project by ID
 * @route   GET /api/projects/:id
 * @access  Public
 */
const getProjectById = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }
    res.status(200).json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new project
 * @route   POST /api/projects
 * @access  Private (Admin)
 */
const createProject = async (req, res, next) => {
  try {
    const { title, description, category, location, completionYear, client, area, featured, status } = req.body;

    // Build images array from uploaded files
    const images = req.files
      ? req.files.map((file) => ({
          url: file.path,
          publicId: file.filename,
        }))
      : [];

    const project = await Project.create({
      title,
      description,
      category,
      location,
      completionYear: completionYear ? Number(completionYear) : undefined,
      client,
      area,
      featured: featured === 'true' || featured === true,
      status: status || 'Completed',
      images,
    });

    res.status(201).json({ success: true, message: 'Project created successfully.', data: project });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a project
 * @route   PUT /api/projects/:id
 * @access  Private (Admin)
 */
const updateProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }

    const { title, description, category, location, completionYear, client, area, featured, status, removeImages } = req.body;

    // Handle image removal
    if (removeImages) {
      const toRemove = Array.isArray(removeImages) ? removeImages : [removeImages];
      for (const publicId of toRemove) {
        await cloudinary.uploader.destroy(publicId);
      }
      project.images = project.images.filter((img) => !toRemove.includes(img.publicId));
    }

    // Add newly uploaded images
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map((file) => ({
        url: file.path,
        publicId: file.filename,
      }));
      project.images = [...project.images, ...newImages];
    }

    // Update fields
    if (title !== undefined) project.title = title;
    if (description !== undefined) project.description = description;
    if (category !== undefined) project.category = category;
    if (location !== undefined) project.location = location;
    if (completionYear !== undefined) project.completionYear = Number(completionYear);
    if (client !== undefined) project.client = client;
    if (area !== undefined) project.area = area;
    if (featured !== undefined) project.featured = featured === 'true' || featured === true;
    if (status !== undefined) project.status = status;

    await project.save();

    res.status(200).json({ success: true, message: 'Project updated successfully.', data: project });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a project and its Cloudinary images
 * @route   DELETE /api/projects/:id
 * @access  Private (Admin)
 */
const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }

    // Delete all images from Cloudinary
    for (const image of project.images) {
      await cloudinary.uploader.destroy(image.publicId);
    }

    await project.deleteOne();

    res.status(200).json({ success: true, message: 'Project deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get project statistics for dashboard
 * @route   GET /api/projects/stats
 * @access  Private (Admin)
 */
const getProjectStats = async (req, res, next) => {
  try {
    const total = await Project.countDocuments();
    const byCategory = await Project.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
    const byStatus = await Project.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);
    const featured = await Project.countDocuments({ featured: true });

    res.status(200).json({
      success: true,
      data: { total, byCategory, byStatus, featured },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProjects, getProjectById, createProject, updateProject, deleteProject, getProjectStats };
