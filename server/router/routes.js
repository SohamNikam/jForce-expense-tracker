const Router = require('koa-router');
const { login, register, getAllExpense, addExpense, updateExpense } = require('../controllers/controller');

const authMiddleware = require('../middlewares/middleware');
const router = new Router();

router.post('/login', login);
router.post('/register', register);
router.post('/expense/add', authMiddleware, addExpense )
router.put('/expense/update/:expenseId', authMiddleware, updateExpense )
router.get('/expense/get/all', authMiddleware, getAllExpense )

module.exports = router;