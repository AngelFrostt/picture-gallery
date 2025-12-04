const express = require('express');
const router = express.Router();

const { galleryInfo } = require('../controllers/galleryController');

router.get('/info', galleryInfo);

module.exports = router;