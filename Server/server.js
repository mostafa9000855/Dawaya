const express = require('express');
const http = require('http');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { Server } = require('socket.io');
require('dotenv').config();

const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const setupSocket = require('./socket/socketHandler');

const authRoutes = require('./routes/authRoutes');
const medicineRoutes = require('./routes/medicineRoutes');
const pharmacyRoutes = require('./routes/pharmacyRoutes');
const orderRoutes = require('./routes/orderRoutes');
const chatRoutes = require('./routes/chatRoutes');
const adminRoutes = require('./routes/adminRoutes');
const aiRoutes = require('./routes/aiRoutes');

const app = express();
const server = http.createServer(app);

// Connect Database
connectDB();

// Socket.io
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE']
  }
});
setupSocket(io);

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Rate Limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  message: { success: false, message: 'Too many requests from this IP' }
});
app.use('/api', limiter);

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/medicines', medicineRoutes);
app.use('/api/pharmacies', pharmacyRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/ai', aiRoutes);

// Root Welcome Endpoint (fixes "Cannot GET /")
app.get('/', (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
    <head>
      <meta charset="UTF-8" />
      <title>دوائي | Dawaya Backend API Server</title>
      <style>
        body { font-family: system-ui, -apple-system, sans-serif; background: #0f172a; color: #f8fafc; text-align: center; padding: 50px 20px; }
        .card { max-width: 600px; margin: 0 auto; background: #1e293b; padding: 40px; border-radius: 24px; box-shadow: 0 20px 40px rgba(0,0,0,0.5); border: 1px solid #334155; }
        h1 { color: #38bdf8; font-size: 28px; margin-bottom: 10px; }
        p { color: #94a3b8; font-size: 14px; line-height: 1.6; }
        .btn { display: inline-block; margin-top: 20px; padding: 14px 28px; background: #1E88E5; color: white; border-radius: 14px; text-decoration: none; font-weight: bold; font-size: 14px; transition: 0.2s; }
        .btn:hover { background: #1565C0; }
        .badge { background: #065f46; color: #34d399; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="card">
        <span class="badge">🚀 خادم API يعمل بنجاح</span>
        <h1>دوائي | Dawaya Server API</h1>
        <p>خادم الخلفية وقواعد البيانات لمنصة دوائي يعمل بشكل طبيعي على المنفذ 5000.</p>
        <p>لفتح الواجهة التفاعلية الكاملة للمستخدمين والأطباء والصيدليات، تفضل بزيارة رابط التجميع الرئيسي:</p>
        <a href="http://localhost:5173" class="btn">فتح واجهة منصة دوائي 🌐 (localhost:5173)</a>
      </div>
    </body>
    </html>
  `);
});

// Health Check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'online',
    platform: 'دوائي | Dawaya Smart Healthcare Platform',
    timestamp: new Date()
  });
});

// Global Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`
  ======================================================
  🚀 [Dawaya Platform Server]
  🌐 Running on: http://localhost:${PORT}
  🏥 Mode: ${process.env.NODE_ENV || 'development'}
  ======================================================
  `);
});
