const express = require('express');
const bodyParser = require('body-parser');
const sequelize = require('./db');

const authRoutes = require('./routes/authRoutes');
const todoRoutes = require('./routes/todoRoutes');
const swaggerSetup = require('./swagger');

const app = express();
app.use(bodyParser.json());

app.use('/api/auth', authRoutes);
app.use('/api/todos', todoRoutes);

// Swagger
swaggerSetup(app);

// Sync database and start server
sequelize.sync().then(() => {
    app.listen(3000, () => {
        console.log('Server running on http://localhost:3000');
        console.log('Swagger docs on http://localhost:3000/api-docs');
    });
});
