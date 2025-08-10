const { DataTypes } = require('sequelize');
const db = require('../Config/dbconnection');

const Practice = db.define('Practice', {
    id:{type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true},

    username: {type: DataTypes.STRING, allowNull: false},
    password: {type: DataTypes.STRING, allowNull: false},
    // confirm_password: {type: DataTypes.STRING, allowNull: false},
    email: {type: DataTypes.STRING, allowNull: false, unique: true},
    
});

Practice.sync({ 
    alter: true 
});


module.exports = Practice;
