const express = require('express');
const historyController = require('../controllers/historyController');
const router = express.Router();

router.get('/', historyController.getHistory);

router.post('/', historyController.createHistory);

module.exports = router;
