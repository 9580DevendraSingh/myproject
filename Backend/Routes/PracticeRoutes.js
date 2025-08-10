// Routes/PracticeRoutes.js
const express = require('express');
const router = express.Router();

const { submitPractice, loginUser } = require('../Controller/userController');

router.post('/practice', submitPractice); 
router.post('/login', loginUser);   

module.exports = router;
