const express = require('express');
const controller = require('../controllers/ordercontroller');

const router = express.Router();

router.get('/', controller.getAllOrders);
router.get('/:id', controller.getOrderById);
router.post('/', controller.createOrder);
router.put('/:id', controller.updateOrder);
router.delete('/:id', controller.deleteOrder);

module.exports = router;