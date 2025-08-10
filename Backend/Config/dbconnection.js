const { Sequelize } = require('sequelize');

const db = new Sequelize('mydatabase2','root','Mysql@123',{
    host: 'localhost',
    dialect: 'mysql'
  }
);

db.authenticate()
  .then(() => console.log('✅ Database connected.'))
  .catch(err => console.error('❌ Database connection failed:', err));

module.exports = db;