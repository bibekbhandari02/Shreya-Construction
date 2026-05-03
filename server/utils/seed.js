/**
 * Database seeder — creates default admin user, services, and sample projects
 * Run with: node utils/seed.js
 */
require('dotenv').config();
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
const mongoose = require('mongoose');
const User    = require('../models/User');
const Service = require('../models/Service');
const Project = require('../models/Project');

// ─── Services ────────────────────────────────────────────────────────────────
const defaultServices = [
  {
    title: 'Tender & Bid Management',
    description: "We monitor PPMO and government tenders daily, prepare complete BOQ, cost estimation, technical and financial proposals, and submit bids through Nepal's e-bidding system — ensuring full compliance with public procurement rules.",
    icon: 'building',
    features: ['PPMO e-bidding submission', 'BOQ preparation', 'Cost estimation & feasibility', 'Technical & financial proposals'],
    order: 1,
  },
  {
    title: 'Road Construction',
    description: "From highway sections to rural access roads, we execute all types of road infrastructure projects — blacktop, gravel, road widening, drainage, and roadside protection works across Nepal's diverse terrain.",
    icon: 'road',
    features: ['Highway & corridor development', 'Rural road construction', 'Blacktop & gravel roads', 'Drainage & slope protection'],
    order: 2,
  },
  {
    title: 'Bridge Construction',
    description: "Specialized bridge construction including RCC bridges, steel bridges, modular bridges, and culverts — with full structural engineering, approach road construction, and compliance with Nepal's load and safety standards.",
    icon: 'factory',
    features: ['RCC & steel bridges', 'Modular bridges', 'Culverts & small bridges', 'Approach road construction'],
    order: 3,
  },
  {
    title: 'Building Construction',
    description: 'We construct government buildings including schools, hospitals, offices, and community infrastructure — with earthquake-resistant RCC frame design fully compliant with Nepal Building Code (NBC) and seismic zone IV requirements.',
    icon: 'home',
    features: ['Schools & hospitals', 'Government offices', 'NBC-compliant RCC frame', 'Renovation & maintenance'],
    order: 4,
  },
  {
    title: 'Design & Build (Turnkey)',
    description: 'End-to-end design and build services for government projects — from site survey and engineering design to full construction execution and final handover. We handle everything under one contract.',
    icon: 'wrench',
    features: ['Site survey & analysis', 'Structural engineering design', 'Full construction execution', 'Final delivery & documentation'],
    order: 5,
  },
  {
    title: 'Project Management',
    description: 'Professional project management for government infrastructure — planning, scheduling, resource allocation, quality control, safety management, Running Bills (IPC), and full PPMO compliance throughout the project lifecycle.',
    icon: 'palette',
    features: ['Planning & scheduling', 'Quality control & testing', 'Running Bills / IPC management', 'Safety & compliance reporting'],
    order: 6,
  },
];

// ─── Projects ─────────────────────────────────────────────────────────────────
// Images sourced from Unsplash (free to use, no attribution required for display)
const defaultProjects = [
  // ── ROAD ────────────────────────────────────────────────────────────────────
  {
    title: 'Kathmandu Ring Road Widening & Upgrading',
    description: 'Major road widening and upgrading project on the Kathmandu Ring Road — expanding from 4 lanes to 6 lanes with improved drainage, pedestrian walkways, and modern road markings. Executed under DoR contract with full PPMO compliance.',
    category: 'Road',
    location: 'Kathmandu, Bagmati Province',
    completionYear: 2023,
    client: 'Department of Roads (DoR), Nepal',
    area: '12.5 km stretch',
    featured: true,
    status: 'Completed',
    images: [
      { url: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80', publicId: 'seed_road_1_main' },
      { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80', publicId: 'seed_road_1_b' },
      { url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80', publicId: 'seed_road_1_c' },
    ],
  },
  {
    title: 'Pokhara–Baglung Highway Rehabilitation',
    description: 'Rehabilitation and blacktopping of the Pokhara–Baglung Highway corridor including slope stabilization, retaining walls, drainage improvement, and road surface restoration across challenging mountain terrain.',
    category: 'Road',
    location: 'Pokhara–Baglung, Gandaki Province',
    completionYear: 2022,
    client: 'Department of Roads (DoR), Gandaki Province',
    area: '28 km corridor',
    featured: true,
    status: 'Completed',
    images: [
      { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80', publicId: 'seed_road_2_main' },
      { url: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80', publicId: 'seed_road_2_b' },
    ],
  },
  {
    title: 'Terai Rural Road Network, Chitwan',
    description: 'Construction of rural access roads connecting 12 villages in Chitwan district under DoLIDAR\'s rural infrastructure program. Includes gravel roads, culverts, and drainage structures to improve connectivity for remote communities.',
    category: 'Road',
    location: 'Chitwan, Bagmati Province',
    completionYear: 2023,
    client: 'DoLIDAR — Rural Infrastructure Program',
    area: '45 km network',
    featured: false,
    status: 'Completed',
    images: [
      { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80', publicId: 'seed_road_3_main' },
      { url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80', publicId: 'seed_road_3_b' },
    ],
  },
  {
    title: 'Pokhara Airport Access Road',
    description: 'Construction of the access road and drainage system for Pokhara Regional International Airport — including 4-lane approach road, roundabouts, stormwater drainage, and landscaping. Completed ahead of the airport inauguration.',
    category: 'Road',
    location: 'Pokhara, Gandaki Province',
    completionYear: 2023,
    client: 'Civil Aviation Authority of Nepal (CAAN)',
    area: '6.2 km',
    featured: true,
    status: 'Completed',
    images: [
      { url: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80', publicId: 'seed_road_4_main' },
      { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80', publicId: 'seed_road_4_b' },
    ],
  },

  // ── BRIDGE ──────────────────────────────────────────────────────────────────
  {
    title: 'Trishuli River RCC Bridge, Nuwakot',
    description: 'Construction of a 120-meter RCC T-girder bridge over the Trishuli River in Nuwakot district. Provides critical connectivity for 8 VDCs and replaces a seasonal suspension bridge. Designed for 70-ton load capacity with seismic zone IV compliance.',
    category: 'Bridge',
    location: 'Nuwakot, Bagmati Province',
    completionYear: 2022,
    client: 'Department of Roads (DoR), Nepal',
    area: '120 m span',
    featured: true,
    status: 'Completed',
    images: [
      { url: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&q=80', publicId: 'seed_bridge_1_main' },
      { url: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80', publicId: 'seed_bridge_1_b' },
      { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80', publicId: 'seed_bridge_1_c' },
    ],
  },
  {
    title: 'Koshi River Steel Bridge, Sunsari',
    description: 'Design and construction of a 200-meter steel truss bridge over the Koshi River in Sunsari district. Serves as a vital link for the Koshi Province highway network, with approach roads and flood protection embankments.',
    category: 'Bridge',
    location: 'Sunsari, Koshi Province',
    completionYear: 2023,
    client: 'Koshi Province Government',
    area: '200 m span',
    featured: true,
    status: 'Completed',
    images: [
      { url: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80', publicId: 'seed_bridge_2_main' },
      { url: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&q=80', publicId: 'seed_bridge_2_b' },
    ],
  },
  {
    title: 'Rapti River Modular Bridge, Dang',
    description: 'Installation of a 60-meter modular steel bridge over the Rapti River in Dang district under DoLIDAR\'s rural connectivity program. Provides year-round access for 5,000+ residents previously cut off during monsoon season.',
    category: 'Bridge',
    location: 'Dang, Lumbini Province',
    completionYear: 2021,
    client: 'DoLIDAR — Lumbini Province',
    area: '60 m span',
    featured: false,
    status: 'Completed',
    images: [
      { url: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&q=80', publicId: 'seed_bridge_3_main' },
    ],
  },

  // ── BUILDING ─────────────────────────────────────────────────────────────────
  {
    title: 'Shree Annapurna Secondary School, Pokhara',
    description: 'Construction of a 3-storey earthquake-resistant school building with 18 classrooms, science labs, a library, and administrative offices — fully compliant with NBC 205 school building standards.',
    category: 'Building',
    location: 'Pokhara, Gandaki Province',
    completionYear: 2022,
    client: 'Gandaki Province Education Ministry',
    area: '3,200 sq m',
    featured: true,
    status: 'Completed',
    images: [
      { url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1200&q=80', publicId: 'seed_building_1_main' },
      { url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80', publicId: 'seed_building_1_b' },
      { url: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80', publicId: 'seed_building_1_c' },
    ],
  },
  {
    title: 'Chitwan District Hospital Extension',
    description: 'Construction of a new 4-storey hospital extension block adding 120 beds, an ICU, operation theatres, and diagnostic facilities. Designed with seismic isolation and NBC-compliant structural systems.',
    category: 'Building',
    location: 'Bharatpur, Bagmati Province',
    completionYear: 2023,
    client: 'Ministry of Health & Population, Nepal',
    area: '5,800 sq m',
    featured: true,
    status: 'Completed',
    images: [
      { url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&q=80', publicId: 'seed_building_2_main' },
      { url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1200&q=80', publicId: 'seed_building_2_b' },
    ],
  },
  {
    title: 'Dharan Municipality Office Complex',
    description: 'Design and construction of the new Dharan Municipality administrative complex — a 5-storey modern office building with public service halls, council chambers, and IT infrastructure. Completed as a turnkey Design & Build project.',
    category: 'Building',
    location: 'Dharan, Koshi Province',
    completionYear: 2024,
    client: 'Dharan Sub-Metropolitan City',
    area: '4,500 sq m',
    featured: false,
    status: 'Completed',
    images: [
      { url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80', publicId: 'seed_building_3_main' },
      { url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&q=80', publicId: 'seed_building_3_b' },
    ],
  },

  // ── TURNKEY ──────────────────────────────────────────────────────────────────
  {
    title: 'Butwal Industrial Warehouse Complex',
    description: 'Turnkey design and construction of a large-scale warehouse and logistics complex in Butwal Industrial Area. Includes 6 warehouse blocks, loading docks, administrative offices, and perimeter security infrastructure.',
    category: 'Turnkey',
    location: 'Butwal, Lumbini Province',
    completionYear: 2022,
    client: 'Department of Industry, Nepal',
    area: '12,000 sq m',
    featured: false,
    status: 'Completed',
    images: [
      { url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80', publicId: 'seed_turnkey_1_main' },
    ],
  },

  // ── RENOVATION ───────────────────────────────────────────────────────────────
  {
    title: 'Birgunj–Pathlaiya Road Upgrading',
    description: 'Upgrading of the Birgunj–Pathlaiya road section including widening, blacktop surfacing, median construction, and installation of road safety features. Critical trade corridor connecting Nepal to India.',
    category: 'Renovation',
    location: 'Birgunj, Madhesh Province',
    completionYear: 2024,
    client: 'Department of Roads, Madhesh Province',
    area: '18 km',
    featured: false,
    status: 'Ongoing',
    images: [
      { url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80', publicId: 'seed_renovation_1_main' },
    ],
  },

  // ── DRAINAGE ─────────────────────────────────────────────────────────────────
  {
    title: 'Kathmandu Valley Stormwater Drainage, Lalitpur',
    description: 'Construction of a comprehensive stormwater drainage network in Lalitpur Metropolitan City covering 8 wards. Includes box culverts, open channels, silt traps, and outfall structures to prevent urban flooding.',
    category: 'Drainage',
    location: 'Lalitpur, Bagmati Province',
    completionYear: 2023,
    client: 'Lalitpur Metropolitan City',
    area: '22 km network',
    featured: false,
    status: 'Completed',
    images: [
      { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80', publicId: 'seed_drainage_1_main' },
    ],
  },
];

// ─── Seed function ────────────────────────────────────────────────────────────
const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Admin user
    const existingAdmin = await User.findOne({ email: 'admin@shreyaconstruction.com' });
    if (!existingAdmin) {
      await User.create({
        name: 'Admin',
        email: 'admin@shreyaconstruction.com',
        password: 'Admin@123',
        role: 'admin',
      });
      console.log('✅ Admin user created: admin@shreyaconstruction.com / Admin@123');
    } else {
      console.log('ℹ️  Admin user already exists');
    }

    // Services
    const serviceCount = await Service.countDocuments();
    if (serviceCount === 0) {
      await Service.insertMany(defaultServices);
      console.log(`✅ ${defaultServices.length} services seeded`);
    } else {
      console.log('ℹ️  Services already exist');
    }

    // Projects
    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      await Project.insertMany(defaultProjects);
      console.log(`✅ ${defaultProjects.length} projects seeded`);
    } else {
      console.log('ℹ️  Projects already exist');
    }

    console.log('\n🎉 Seeding complete!');
    console.log('   Admin: admin@shreyaconstruction.com / Admin@123');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
};

seed();
