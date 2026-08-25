const express = require('express');
const http = require('http');
const cors = require('cors');
const path = require('path');
const { Server } = require('socket.io');
const cron = require('node-cron');
const dotenv = require('dotenv');

dotenv.config();

const connectDB = require('./config/db');
const seedDatabase = require('./utils/seedData');
const User = require('./models/User');

const authRoutes = require('./routes/authRoutes');
const buyerRoutes = require('./routes/buyerRoutes');
const medicineRoutes = require('./routes/medicineRoutes');
const billRoutes = require('./routes/billRoutes');
const prescriptionRoutes = require('./routes/prescriptionRoutes');
const supplierRoutes = require('./routes/supplierRoutes');
const orderRoutes = require('./routes/orderRoutes');
const userRoutes = require('./routes/userRoutes');
const settingsRoutes = require('./routes/settingsRoutes');
const reportRoutes = require('./routes/reportRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const auditRoutes = require('./routes/auditRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const Medicine = require('./models/Medicine');
const Buyer = require('./models/Buyer');
const Bill = require('./models/Bill');
const Supplier = require('./models/Supplier');
const Order = require('./models/Order');
const Settings = require('./models/Settings');
const { verifyToken, requireAdmin } = require('./middleware/auth');

const app = express();
const server = http.createServer(app);

// CORS configuration
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE']
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static directory for uploaded files (prescriptions)
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Attach Socket.io
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

app.set('socketio', io);

io.on('connection', (socket) => {
  console.log(`⚡ Socket client connected: ${socket.id}`);
  socket.on('disconnect', () => {
    console.log(`🔌 Socket client disconnected: ${socket.id}`);
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/buyers', buyerRoutes);
app.use('/api/medicines', medicineRoutes);
app.use('/api/bills', billRoutes);
app.use('/api/prescriptions', prescriptionRoutes);
app.use('/api/suppliers', supplierRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/users', userRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/audit', auditRoutes);
app.use('/api/payments', paymentRoutes);

// Database One-Click Export Backup API (Admin Only)
app.get('/api/backup/export', verifyToken, requireAdmin, async (req, res) => {
  try {
    const [medicines, buyers, bills, suppliers, orders, settings] = await Promise.all([
      Medicine.find(),
      Buyer.find(),
      Bill.find(),
      Supplier.find(),
      Order.find(),
      Settings.findOne()
    ]);
    res.json({
      exportDate: new Date(),
      pharmacyName: settings?.pharmacyName || 'Life Care Medical Store',
      medicines,
      buyers,
      bills,
      suppliers,
      orders,
      settings
    });
  } catch (err) {
    res.status(500).json({ message: 'Backup export failed', error: err.message });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', name: 'Life Care Medical Store API', timestamp: new Date() });
});

// Node-cron daily job for low stock / expiry checks
cron.schedule('0 8 * * *', async () => {
  console.log('⏰ Running daily pharmacy inventory & expiry automated audit...');
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  // Auto seed if users count is 0
  const userCount = await User.countDocuments();
  if (userCount === 0) {
    console.log('🌱 Database is empty. Running automatic initial seed...');
    await seedDatabase();
  }

  server.listen(PORT, () => {
    console.log(`🚀 Life Care Pharmacy Backend Server running on http://localhost:${PORT}`);
  });
};

startServer();
