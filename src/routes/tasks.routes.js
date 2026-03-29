const router = require('express').Router();
const ctrl = require('../controllers/tasks.controller');
const auth = require('../middleware/auth');

router.use(auth)

router.get('/', ctrl.getTasks);
router.post('/', ctrl.createTask);
router.put('/:id', ctrl.updateTask);
router.delete('/:id', ctrl.deleteTask);
router.patch('/:id/move', ctrl.moveTask);

module.exports = router;