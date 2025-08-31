const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('todo_db', 'root', '', {
    host: 'localhost',
    port: 3306,   // 👈 specify the MySQL port here
    dialect: 'mysql',
});

sequelize.authenticate()
    .then(() => console.log('Database connected'))
    .catch(err => console.error('DB Connection Error:', err));

module.exports = sequelize;
