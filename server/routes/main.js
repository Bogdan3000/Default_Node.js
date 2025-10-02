const express = require('express');
const router = express.Router();

// Главная страница
router.get('/', (req, res) => {
    res.sendFile('index.html', { root: 'static' });
});

module.exports = router;