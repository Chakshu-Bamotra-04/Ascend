const router = require('express').Router();
const auth = require('../middleware/auth');
const c = require('../controllers/workout.controller');
router.get('/', auth, c.list);
module.exports = router;
