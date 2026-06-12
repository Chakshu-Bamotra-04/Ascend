const router = require('express').Router();
const auth = require('../middleware/auth');
const c = require('../controllers/quest.controller');
router.get('/', auth, c.list);
router.post('/', auth, c.create);
router.post('/:id/complete', auth, c.complete);
module.exports = router;
