const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const consultationRoutes = require('./routes/consultation');
const contactRoutes = require('./routes/contact');
const projectRoutes = require('./routes/projects');
const quotesRoutes = require('./routes/quotes');

const app = express();
const PORT = process.env.PORT || 5000;

// Trust proxy - important for rate limiting and getting correct client IPs
if (process.env.NODE_ENV === 'production') {
    app.set('trust proxy', 1); // trust first proxy
} else {
    // In development, don't trust proxy to avoid X-Forwarded-For issues
    app.set('trust proxy', false);
}

// Security middleware
app.use(helmet());
app.use(cors({
    origin: process.env.NODE_ENV === 'development' ? true : (process.env.CLIENT_URL || 'http://localhost:3000'),
    credentials: true
}));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
    // Configure key generator to handle X-Forwarded-For issues
    keyGenerator: (req) => {
        return req.ip || req.connection.remoteAddress || 'unknown';
    },
    // Skip rate limiting for certain conditions if needed
    skip: (req) => {
        // Skip rate limiting in development if needed
        return process.env.NODE_ENV === 'development' && req.ip === '::1';
    }
});
app.use(limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/consultation', consultationRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/quotes', quotesRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        error: 'Something went wrong!',
        message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});