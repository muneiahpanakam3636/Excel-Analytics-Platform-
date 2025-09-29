require('dotenv').config();
const express = require('express');
const cors = require("cors");
const mongoose = require('mongoose');

//Routes
const authRoutes = require('./routes/auth');
const protectedRoutes = require('./routes/protected');
const dashboardRoute = require("./routes/dashboard");
const uploadRoute = require('./routes/uploadRoute');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// 👉 Routes
app.use('/api/auth', authRoutes);
app.use("/api/dashboard", dashboardRoute); 
app.use('/api', protectedRoutes);
app.use('/api/upload', uploadRoute);

app.get('/', (req, res) => {
  res.send('✅ Server and Database working!');
});

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('✅ MongoDB Connected!');
  
  app.listen(PORT, () => {
    console.log(`🚀 Server is working: http://localhost:${PORT}`);
  });
})
.catch((err) => {
  console.error('❌ MongoDB Connection Error:', err);
});
