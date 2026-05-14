const express = require('express');
const userRoutes = require('./src/routes/userRoutes');

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
    console.log('Các route API:');
    console.log('- GET  /api/users');
    console.log('- GET  /api/users/:id');
    console.log('- POST /api/users');
});
