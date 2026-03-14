require("dotenv").config();
const mongoose = require("mongoose");
const Endpoint = require("./src/models/Endpoint");

const seeds = [
  { name: "GitHub API", url: "https://api.github.com" },
  {
    name: "JSON Placeholder",
    url: "https://jsonplaceholder.typicode.com/posts",
  },
  { name: "Public IP API", url: "https://api.ipify.org?format=json" },
];

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    const existing = await Endpoint.countDocuments();
    if (existing > 0) {
      console.log(`ℹ️  Already has ${existing} endpoint(s), skipping seed.`);
      process.exit(0);
    }
    await Endpoint.insertMany(seeds);
    console.log(`✅ Seeded ${seeds.length} endpoints into api_health_monitor`);
    process.exit(0);
  })
  .catch((err) => {
    console.error("❌", err.message);
    process.exit(1);
  });
