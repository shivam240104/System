// import express from "express";
// import cors from "cors";

// const app = express();
// const PORT = process.env.PORT || 5000;

// app.use(cors());
// app.use(express.json());

// // Mock alumni data
// const alumni = [
//   { name: "Sarah Chen", company: "Google", role: "ML Engineer", location: "San Francisco", skills: ["AI", "ML"], year: 2018 },
//   { name: "David Park", company: "OpenAI", role: "Research Scientist", location: "San Francisco", skills: ["AI", "NLP"], year: 2019 },
//   { name: "Lisa Wang", company: "Meta", role: "AI Product Manager", location: "New York", skills: ["AI", "Product"], year: 2018 },
//   { name: "John Doe", company: "Microsoft", role: "Software Engineer", location: "Seattle", skills: ["C#", "Cloud"], year: 2020 },
//   { name: "Emma Lee", company: "Amazon", role: "Data Scientist", location: "Seattle", skills: ["ML", "Python"], year: 2017 },
// ];

// // Helper function to search alumni
// function searchAlumni(query) {
//   const q = query.toLowerCase();
//   return alumni.filter(a =>
//     a.name.toLowerCase().includes(q) ||
//     a.company.toLowerCase().includes(q) ||
//     a.role.toLowerCase().includes(q) ||
//     a.location.toLowerCase().includes(q) ||
//     a.skills.some(skill => skill.toLowerCase().includes(q)) ||
//     a.year.toString() === q
//   );
// }

// // API endpoint
// app.post("/api/chat", (req, res) => {
//   const { query } = req.body;
//   if (!query) return res.status(400).json({ error: "Query is required" });

//   const results = searchAlumni(query);
//   res.json({
//     message: `Found ${results.length} alumni matching your query!`,
//     results: results.map(r => ({
//       name: r.name,
//       company: r.company,
//       role: r.role,
//       match: Math.floor(Math.random() * 21) + 80 + "%", // Mock match %
//     })),
//   });
// });

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });



import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import fs from "fs";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 8080;

// ✅ Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ✅ Alumni Schema & Model
const alumniSchema = new mongoose.Schema({
  alumni_id: String,
  first_name: String,
  last_name: String,
  email: String,
  phone: String,
  department: String,
  batch_year: Number,
  current_position: String,
  company: String,
  location: String,
  linkedIn: String,
  skills: [String],
  willing_to_mentor: Boolean,
  areas_of_mentorship: [String],
  donations: Array
});

const Alumni = mongoose.model("Alumni", alumniSchema);

// ✅ Student Schema & Model
const studentSchema = new mongoose.Schema({
  student_id: String,
  first_name: String,
  last_name: String,
  email: String,
  phone: String,
  department: String,
  year_of_study: Number,
  enrollment_year: Number,
  expected_graduation_year: Number,
  skills: [String],
  interests: [String],
  current_projects: [String]
});

const Student = mongoose.model("Student", studentSchema);

// ✅ Seed data (optional, run only once)
const seedData = async () => {
  const alumniData = JSON.parse(fs.readFileSync("./data/alumni.json", "utf-8"));
  const studentData = JSON.parse(fs.readFileSync("./data/students.json", "utf-8"));

  const alumniCount = await Alumni.countDocuments();
  const studentCount = await Student.countDocuments();

  if (alumniCount === 0) {
    await Alumni.insertMany(alumniData);
    console.log("✅ Alumni data seeded!");
  }

  if (studentCount === 0) {
    await Student.insertMany(studentData);
    console.log("✅ Students data seeded!");
  }
};

seedData();

// ✅ API endpoint to search alumni
app.post("/api/chat", async (req, res) => {
  const { query } = req.body;
  if (!query) return res.status(400).json({ error: "Query is required" });

  try {
    const searchRegex = new RegExp(query, "i");
    const results = await Alumni.find({
      $or: [
        { first_name: searchRegex },
        { last_name: searchRegex },
        { company: searchRegex },
        { current_position: searchRegex },
        { location: searchRegex },
        { skills: searchRegex },
        { batch_year: query }
      ]
    }).limit(10);

    res.json({
      message: `Found ${results.length} alumni matching your query!`,
      results: results.map((r) => ({
        name: `${r.first_name} ${r.last_name}`,
        company: r.company,
        role: r.current_position,
        match: `${Math.floor(Math.random() * 21) + 80}%`
      }))
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong while fetching data" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

