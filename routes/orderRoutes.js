const express= require('express');
const router=express.Router();
const {createOrder, getAllOrders,getUserorders,getorder,updateOrder,getAllOrdersBystatus,cancelOrderByClient,changeStatusByAdmin}= require('../controllers/orderController');

const {authorize} = require('../midleware/role');

const {authenticate}=require('../midleware/authanticate')

const paginate = require('../midleware/pagination');
const Order = require('../models/orders');


router.post('/',authenticate,authorize('user'),createOrder);
router.patch('/:id',authenticate,authorize('user'),updateOrder);
router.get('/',authenticate,authorize('admin'),getAllOrders);
router.post('/bystatus',authenticate,authorize('admin'),getAllOrdersBystatus);
router.get('/user',authenticate,authorize('user'),getUserorders);
router.post('/change-status-by-Admin/:id',authenticate,authorize('admin'),changeStatusByAdmin);
router.get('/cancelByUser/:id',authenticate,authorize('user'),cancelOrderByClient);
router.get('/:id',authenticate,authorize('admin','user'),getorder); 


module.exports = router;