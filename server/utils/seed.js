/**
 * Database seeder
 * Run with: node utils/seed.js
 */
require("dotenv").config();
const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const mongoose = require("mongoose");
const User    = require("../models/User");
const Service = require("../models/Service");
const Project = require("../models/Project");

const defaultServices = [
  { title: "Tender & Bid Management", description: "We monitor PPMO and government tenders daily, prepare complete BOQ, cost estimation, technical and financial proposals, and submit bids through Nepal's e-bidding system.", icon: "building", features: ["PPMO e-bidding submission","BOQ preparation","Cost estimation & feasibility","Technical & financial proposals"], order: 1 },
  { title: "Road Construction", description: "From highway sections to rural access roads, we execute all types of road infrastructure projects across Nepal's diverse terrain.", icon: "road", features: ["Highway & corridor development","Rural road construction","Blacktop & gravel roads","Drainage & slope protection"], order: 2 },
  { title: "Bridge Construction", description: "Specialized bridge construction including RCC bridges, steel bridges, modular bridges, and culverts.", icon: "factory", features: ["RCC & steel bridges","Modular bridges","Culverts & small bridges","Approach road construction"], order: 3 },
  { title: "Building Construction", description: "We construct government buildings including schools, hospitals, offices, and community infrastructure with NBC-compliant RCC frame design.", icon: "home", features: ["Schools & hospitals","Government offices","NBC-compliant RCC frame","Renovation & maintenance"], order: 4 },
  { title: "Design & Build (Turnkey)", description: "End-to-end design and build services for government projects from site survey to final handover.", icon: "wrench", features: ["Site survey & analysis","Structural engineering design","Full construction execution","Final delivery & documentation"], order: 5 },
  { title: "Project Management", description: "Professional project management for government infrastructure with full PPMO compliance throughout the project lifecycle.", icon: "palette", features: ["Planning & scheduling","Quality control & testing","Running Bills / IPC management","Safety & compliance reporting"], order: 6 },
];

const defaultProjects = [
  {
    title: "Construction of Palika Bhawan, Mugum Karmarong Rural Municipality",
    description: "Construction of a 2-storey municipal office building (Palika Bhawan) for Mugum Karmarong Rural Municipality in Mugu district. Earthquake-resistant RCC frame building fully compliant with NBC 205. Includes administrative offices, public service counters, council hall, and sanitation facilities.",
    category: "Building", location: "Mugum Karmarong, Mugu, Karnali Province", completionYear: 2082,
    client: "Mugum Karmarong Rural Municipality", area: "1,200 sq m", province: "Karnali",
    tenderNumber: "CRM/JML/02/2082/83", contractNumber: "MKRM/CNT/02/2082",
    procuringEntity: "Mugum Karmarong Rural Municipality, Mugu", contractAmount: "NPR 1,85,40,000",
    contractorClass: "Class B", contractDate: "2082-01-15", completionDate: "2082-12-30",
    featured: true, status: "Ongoing",
    images: [{ url: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1200&q=80", publicId: "seed_mugu_palika_main" }, { url: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80", publicId: "seed_mugu_palika_b" }],
  },
  {
    title: "Upgrading of Gamgadhi–Rara Lake Road, Mugu",
    description: "Upgrading and gravelling of the Gamgadhi–Rara Lake road section including earthwork, sub-base preparation, gravel surfacing, side drain construction, and culvert installation. Provides critical access to Rara National Park and surrounding communities in Mugu district.",
    category: "Road", location: "Gamgadhi, Mugu, Karnali Province", completionYear: 2081,
    client: "District Technical Office (DTO), Mugu", area: "14.5 km", province: "Karnali",
    tenderNumber: "DTO/MGU/RD/05/2081/82", contractNumber: "DTO-MGU/CNT/RD/05/2081",
    procuringEntity: "District Technical Office, Mugu", contractAmount: "NPR 3,42,60,000",
    contractorClass: "Class B", contractDate: "2081-02-20", completionDate: "2081-11-15",
    featured: true, status: "Completed",
    images: [{ url: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80", publicId: "seed_mugu_road_main" }, { url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80", publicId: "seed_mugu_road_b" }],
  },
  {
    title: "Construction of Health Post Building, Khatyad Rural Municipality, Mugu",
    description: "Construction of a new health post building at Khatyad Rural Municipality ward no. 4, Mugu district. Single-storey RCC structure includes OPD rooms, maternity ward, medicine store, staff quarters, and toilet block — serving over 3,000 residents in remote Karnali.",
    category: "Building", location: "Khatyad, Mugu, Karnali Province", completionYear: 2081,
    client: "Khatyad Rural Municipality, Mugu", area: "480 sq m", province: "Karnali",
    tenderNumber: "KRM/MGU/BLD/03/2081/82", contractNumber: "KRM-MGU/CNT/03/2081",
    procuringEntity: "Khatyad Rural Municipality, Mugu", contractAmount: "NPR 78,50,000",
    contractorClass: "Class C", contractDate: "2081-03-10", completionDate: "2081-10-30",
    featured: false, status: "Completed",
    images: [{ url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&q=80", publicId: "seed_mugu_health_main" }],
  },
  {
    title: "Construction of Chandannath Municipality Office Building, Jumla",
    description: "Construction of a 3-storey administrative office building for Chandannath Municipality, Jumla. NBC-compliant RCC frame structure includes public service halls, revenue offices, council chambers, IT room, and conference hall. Executed under PPMO e-bidding procurement.",
    category: "Building", location: "Chandannath, Jumla, Karnali Province", completionYear: 2082,
    client: "Chandannath Municipality, Jumla", area: "2,100 sq m", province: "Karnali",
    tenderNumber: "CHM/JML/BLD/01/2082/83", contractNumber: "CHM-JML/CNT/01/2082",
    procuringEntity: "Chandannath Municipality, Jumla", contractAmount: "NPR 2,95,80,000",
    contractorClass: "Class A", contractDate: "2082-01-05", completionDate: "2083-03-30",
    featured: true, status: "Ongoing",
    images: [{ url: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80", publicId: "seed_jumla_mun_main" }, { url: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1200&q=80", publicId: "seed_jumla_mun_b" }],
  },
  {
    title: "Blacktopping of Jumla–Sinja Road Section",
    description: "Blacktopping and road improvement of the Jumla–Sinja road section including sub-base, base course, bituminous surface, side drains, and retaining walls. Sinja Valley is a UNESCO World Heritage candidate site and this road improves access for tourism and local communities.",
    category: "Road", location: "Jumla–Sinja, Jumla, Karnali Province", completionYear: 2081,
    client: "Department of Roads, Karnali Province Division", area: "22 km", province: "Karnali",
    tenderNumber: "DOR/KRN/JML/RD/08/2081/82", contractNumber: "DOR-KRN/CNT/RD/08/2081",
    procuringEntity: "Department of Roads, Karnali Province Road Division, Jumla", contractAmount: "NPR 8,64,20,000",
    contractorClass: "Class A", contractDate: "2081-01-25", completionDate: "2082-01-20",
    featured: true, status: "Completed",
    images: [{ url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80", publicId: "seed_jumla_road_main" }, { url: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80", publicId: "seed_jumla_road_b" }],
  },
  {
    title: "Construction of RCC Bridge over Tila River, Jumla",
    description: "Construction of a 55-meter RCC T-girder bridge over the Tila River at Jumla connecting Chandannath Municipality with Tatopani Rural Municipality. Replaces a seasonal wooden crossing and provides year-round access for 12,000+ residents.",
    category: "Bridge", location: "Tila River, Jumla, Karnali Province", completionYear: 2081,
    client: "District Technical Office (DTO), Jumla", area: "55 m span", province: "Karnali",
    tenderNumber: "DTO/JML/BRG/04/2081/82", contractNumber: "DTO-JML/CNT/BRG/04/2081",
    procuringEntity: "District Technical Office, Jumla", contractAmount: "NPR 4,18,75,000",
    contractorClass: "Class B", contractDate: "2081-02-10", completionDate: "2081-12-25",
    featured: true, status: "Completed",
    images: [{ url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&q=80", publicId: "seed_jumla_bridge_main" }, { url: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80", publicId: "seed_jumla_bridge_b" }],
  },
  {
    title: "Construction of Shree Karnali Secondary School Building, Jumla",
    description: "Construction of a 2-storey earthquake-resistant school building at Shree Karnali Secondary School, Jumla with 12 classrooms, science lab, library, and administrative block. Funded under the School Sector Development Program (SSDP) with full NBC 205 compliance.",
    category: "Building", location: "Jumla Bazar, Jumla, Karnali Province", completionYear: 2080,
    client: "District Education Coordination Office, Jumla", area: "1,440 sq m", province: "Karnali",
    tenderNumber: "DECO/JML/SCH/06/2080/81", contractNumber: "DECO-JML/CNT/06/2080",
    procuringEntity: "District Education Coordination Office, Jumla", contractAmount: "NPR 1,62,30,000",
    contractorClass: "Class B", contractDate: "2080-03-15", completionDate: "2081-02-28",
    featured: false, status: "Completed",
    images: [{ url: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1200&q=80", publicId: "seed_jumla_school_main" }],
  },
  {
    title: "Construction of Simikot Airport Terminal Building, Humla",
    description: "Construction of a new passenger terminal building at Simikot Airport, Humla district. Single-storey structure includes check-in counters, waiting lounge, security screening area, and administrative offices — improving air connectivity for Nepal's most remote district.",
    category: "Building", location: "Simikot, Humla, Karnali Province", completionYear: 2081,
    client: "Civil Aviation Authority of Nepal (CAAN)", area: "680 sq m", province: "Karnali",
    tenderNumber: "CAAN/HML/BLD/02/2081/82", contractNumber: "CAAN-HML/CNT/02/2081",
    procuringEntity: "Civil Aviation Authority of Nepal (CAAN), Simikot", contractAmount: "NPR 1,24,60,000",
    contractorClass: "Class B", contractDate: "2081-01-20", completionDate: "2081-09-15",
    featured: true, status: "Completed",
    images: [{ url: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80", publicId: "seed_humla_airport_main" }, { url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&q=80", publicId: "seed_humla_airport_b" }],
  },
  {
    title: "Rural Road Construction, Namkha Rural Municipality, Humla",
    description: "Construction of a new rural access road connecting Namkha Rural Municipality headquarters to ward no. 6 and 7 in Humla district. Includes earthwork, sub-base, gravel surfacing, culverts, and retaining walls across high-altitude terrain at 3,200m elevation.",
    category: "Road", location: "Namkha, Humla, Karnali Province", completionYear: 2082,
    client: "Namkha Rural Municipality, Humla", area: "18 km", province: "Karnali",
    tenderNumber: "NRM/HML/RD/03/2082/83", contractNumber: "NRM-HML/CNT/RD/03/2082",
    procuringEntity: "Namkha Rural Municipality, Humla", contractAmount: "NPR 5,76,40,000",
    contractorClass: "Class B", contractDate: "2082-02-01", completionDate: "2082-11-30",
    featured: false, status: "Ongoing",
    images: [{ url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80", publicId: "seed_humla_road_main" }],
  },
  {
    title: "Construction of District Hospital Building, Simikot, Humla",
    description: "Construction of a new 2-storey district hospital building at Simikot, Humla with OPD, IPD wards, operation theatre, X-ray room, laboratory, pharmacy, and staff quarters. Seismic-resistant structure to serve the entire Humla district population.",
    category: "Building", location: "Simikot, Humla, Karnali Province", completionYear: 2082,
    client: "District Health Office, Humla", area: "2,400 sq m", province: "Karnali",
    tenderNumber: "DHO/HML/BLD/01/2082/83", contractNumber: "DHO-HML/CNT/01/2082",
    procuringEntity: "District Health Office, Humla", contractAmount: "NPR 3,85,20,000",
    contractorClass: "Class A", contractDate: "2082-01-10", completionDate: "2083-01-05",
    featured: true, status: "Ongoing",
    images: [{ url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&q=80", publicId: "seed_humla_hospital_main" }, { url: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1200&q=80", publicId: "seed_humla_hospital_b" }],
  },
  {
    title: "Construction of Tripurasundari Municipality Office, Dolpa",
    description: "Construction of a 2-storey Palika Bhawan for Tripurasundari Municipality, Dolpa. NBC-compliant RCC structure serves as the main administrative hub with public service counters, revenue office, planning section, and council hall.",
    category: "Building", location: "Dunai, Dolpa, Karnali Province", completionYear: 2081,
    client: "Tripurasundari Municipality, Dolpa", area: "1,560 sq m", province: "Karnali",
    tenderNumber: "TRM/DLP/BLD/01/2081/82", contractNumber: "TRM-DLP/CNT/01/2081",
    procuringEntity: "Tripurasundari Municipality, Dolpa", contractAmount: "NPR 2,14,50,000",
    contractorClass: "Class B", contractDate: "2081-01-30", completionDate: "2082-01-25",
    featured: true, status: "Completed",
    images: [{ url: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80", publicId: "seed_dolpa_mun_main" }, { url: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1200&q=80", publicId: "seed_dolpa_mun_b" }],
  },
  {
    title: "Upgrading of Dunai–Juphal Road, Dolpa",
    description: "Upgrading and gravelling of the Dunai–Juphal road section in Dolpa district including earthwork, sub-base, gravel surfacing, drainage structures, and slope protection works. Connects Dolpa district headquarters to Juphal Airport, the main air gateway to Upper Dolpa.",
    category: "Road", location: "Dunai–Juphal, Dolpa, Karnali Province", completionYear: 2081,
    client: "District Technical Office (DTO), Dolpa", area: "11 km", province: "Karnali",
    tenderNumber: "DTO/DLP/RD/07/2081/82", contractNumber: "DTO-DLP/CNT/RD/07/2081",
    procuringEntity: "District Technical Office, Dolpa", contractAmount: "NPR 2,98,40,000",
    contractorClass: "Class B", contractDate: "2081-03-05", completionDate: "2081-11-20",
    featured: false, status: "Completed",
    images: [{ url: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80", publicId: "seed_dolpa_road_main" }],
  },
  {
    title: "Construction of RCC Bridge over Thuli Bheri River, Dolpa",
    description: "Construction of a 45-meter RCC T-girder bridge over the Thuli Bheri River at Dunai, Dolpa. Provides critical connectivity between Tripurasundari Municipality and Shey Phoksundo Rural Municipality, replacing a dangerous seasonal crossing.",
    category: "Bridge", location: "Thuli Bheri River, Dunai, Dolpa, Karnali Province", completionYear: 2080,
    client: "District Technical Office (DTO), Dolpa", area: "45 m span", province: "Karnali",
    tenderNumber: "DTO/DLP/BRG/02/2080/81", contractNumber: "DTO-DLP/CNT/BRG/02/2080",
    procuringEntity: "District Technical Office, Dolpa", contractAmount: "NPR 3,52,80,000",
    contractorClass: "Class B", contractDate: "2080-02-15", completionDate: "2080-12-10",
    featured: false, status: "Completed",
    images: [{ url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&q=80", publicId: "seed_dolpa_bridge_main" }, { url: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80", publicId: "seed_dolpa_bridge_b" }],
  },
  {
    title: "Construction of Raskot Municipality Office Building, Kalikot",
    description: "Construction of a 2-storey Palika Bhawan for Raskot Municipality, Kalikot district. Earthquake-resistant RCC frame building includes administrative offices, public service hall, revenue section, planning office, and a council chamber for 15 ward representatives.",
    category: "Building", location: "Raskot, Kalikot, Karnali Province", completionYear: 2082,
    client: "Raskot Municipality, Kalikot", area: "1,680 sq m", province: "Karnali",
    tenderNumber: "RSM/KLK/BLD/02/2082/83", contractNumber: "RSM-KLK/CNT/02/2082",
    procuringEntity: "Raskot Municipality, Kalikot", contractAmount: "NPR 2,32,60,000",
    contractorClass: "Class B", contractDate: "2082-01-18", completionDate: "2082-12-15",
    featured: true, status: "Ongoing",
    images: [{ url: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1200&q=80", publicId: "seed_kalikot_mun_main" }, { url: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80", publicId: "seed_kalikot_mun_b" }],
  },
  {
    title: "Blacktopping of Kalikot–Manma Road Section",
    description: "Blacktopping and upgrading of the Kalikot–Manma road section including sub-base, base course, bituminous macadam, side drains, and retaining walls. Manma is the district headquarters of Kalikot and this road is a key link in the Karnali Province road network.",
    category: "Road", location: "Kalikot–Manma, Kalikot, Karnali Province", completionYear: 2081,
    client: "Department of Roads, Karnali Province Division", area: "16 km", province: "Karnali",
    tenderNumber: "DOR/KRN/KLK/RD/06/2081/82", contractNumber: "DOR-KRN/CNT/RD/06/2081",
    procuringEntity: "Department of Roads, Karnali Province Road Division, Kalikot", contractAmount: "NPR 6,48,90,000",
    contractorClass: "Class A", contractDate: "2081-02-05", completionDate: "2082-02-01",
    featured: false, status: "Completed",
    images: [{ url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80", publicId: "seed_kalikot_road_main" }, { url: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80", publicId: "seed_kalikot_road_b" }],
  },
  {
    title: "Construction of Khandachakra Secondary School, Kalikot",
    description: "Construction of a 2-storey school building at Khandachakra Secondary School, Kalikot with 10 classrooms, science lab, computer room, and administrative block. Funded under the School Sector Development Program (SSDP) with NBC 205 seismic compliance.",
    category: "Building", location: "Khandachakra, Kalikot, Karnali Province", completionYear: 2080,
    client: "District Education Coordination Office, Kalikot", area: "1,200 sq m", province: "Karnali",
    tenderNumber: "DECO/KLK/SCH/04/2080/81", contractNumber: "DECO-KLK/CNT/04/2080",
    procuringEntity: "District Education Coordination Office, Kalikot", contractAmount: "NPR 1,38,70,000",
    contractorClass: "Class B", contractDate: "2080-03-20", completionDate: "2081-03-10",
    featured: false, status: "Completed",
    images: [{ url: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1200&q=80", publicId: "seed_kalikot_school_main" }],
  },
  {
    title: "Construction of Modular Bridge over Karnali River, Kalikot",
    description: "Supply and installation of a 60-meter modular steel bridge over the Karnali River at Kalikot, connecting Raskot Municipality with Palata Rural Municipality. Provides year-round access for over 8,000 residents previously isolated during monsoon floods.",
    category: "Bridge", location: "Karnali River, Kalikot, Karnali Province", completionYear: 2081,
    client: "District Technical Office (DTO), Kalikot", area: "60 m span", province: "Karnali",
    tenderNumber: "DTO/KLK/BRG/03/2081/82", contractNumber: "DTO-KLK/CNT/BRG/03/2081",
    procuringEntity: "District Technical Office, Kalikot", contractAmount: "NPR 3,86,50,000",
    contractorClass: "Class B", contractDate: "2081-01-28", completionDate: "2081-10-20",
    featured: false, status: "Completed",
    images: [{ url: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80", publicId: "seed_kalikot_bridge_main" }],
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    const existingAdmin = await User.findOne({ email: "admin@shreyaconstruction.com" });
    if (!existingAdmin) {
      await User.create({ name: "Admin", email: "admin@shreyaconstruction.com", password: "Admin@123", role: "admin" });
      console.log("Admin user created: admin@shreyaconstruction.com / Admin@123");
    } else {
      console.log("Admin user already exists");
    }

    const serviceCount = await Service.countDocuments();
    if (serviceCount === 0) {
      await Service.insertMany(defaultServices);
      console.log(defaultServices.length + " services seeded");
    } else {
      console.log("Services already exist");
    }

    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      await Project.insertMany(defaultProjects);
      console.log(defaultProjects.length + " projects seeded");
    } else {
      console.log("Projects already exist — delete existing projects first to re-seed");
    }

    console.log("\nSeeding complete!");
    console.log("   Admin: admin@shreyaconstruction.com / Admin@123");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
};

seed();
