const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: [150, 'Title cannot exceed 150 characters'],
    },
    description: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Road', 'Bridge', 'Building', 'Turnkey', 'Renovation', 'Drainage'],
    },
    location: {
      type: String,
      trim: true,
      default: '',
    },
    completionYear: {
      type: Number,
    },
    client: {
      type: String,
      trim: true,
      default: '',
    },
    area: {
      type: String,
      trim: true,
      default: '',
    },
    featured: {
      type: Boolean,
      default: false,
    },
    images: [
      {
        url: { type: String, required: true },
        publicId: { type: String, required: true },
      },
    ],
    status: {
      type: String,
      enum: ['Completed', 'Ongoing', 'Upcoming'],
      default: 'Completed',
    },
  },
  { timestamps: true }
);

// Index for faster queries
projectSchema.index({ category: 1, createdAt: -1 });
projectSchema.index({ featured: 1 });

module.exports = mongoose.model('Project', projectSchema);
