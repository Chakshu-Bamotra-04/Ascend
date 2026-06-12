const router = require('express').Router();
const auth = require('../middleware/auth');
const c = require('../controllers/leaderboard.controller');
router.get('/', auth, c.global);
module.exports = router;
