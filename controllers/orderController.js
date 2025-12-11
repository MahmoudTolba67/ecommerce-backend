const Order= require('../models/orders');
const Product = require('../models/porduct');
const { default: mongoose } = require('mongoose');
const catchAsync = require('../utilites/catch-async.utils');
const AppError = require('../utilites/app-error.utils');

const { CreateOrder, UpdatedOrder, changeStatusByAdminValidate, StatusValidate } =
  require('../validation/order.validation');
 const {cacheKeyBestSeller}=require('./productController')
const memoryCache = require('../utilites/memory-cache');

let orderCounter = 0;

 function refreshBestSellers() {
    orderCounter++;

    if (orderCounter >= 5) {
        memoryCache.del(cacheKeyBestSeller);
        orderCounter = 0;
    }
}


exports.createOrder = catchAsync(async (req, res) => {




  try {
    const userId = req.user._id;

    const { error, value } = CreateOrder.validate(req.body, { abortEarly: false });
    console.log(req.body,error?.details);
    
    if (error) return res.status(400).json({ errors: error.details });
 
    value.user._id = userId;

    let total = 0;
 
    await Promise.all(
      value.products.map(async (item) => {
        const product = await Product.findOneAndUpdate(
          {
            _id: item._id,
            stock: { $gte: item.quantity }
          },
          { $inc: { stock: -item.quantity ,salesCount:item.quantity} },
          { new: true }
        );

        if (!product)
            
          throw new Error(`Product ${item._id} not found or not enough stock`);

        if (product.price !== item.price)
          throw new Error(`Price of product ${item._id} has changed`);

        total += item.price * item.quantity;
      })
    );

    value.totalPrice = total;
 
    const order = await Order.create([value]);

 
    refreshBestSellers();
    return res.status(201).json({
      message: "Order created",
      order: order[0]
    });

  } catch (err) {
 
    throw new AppError(`${err.message}`,400);
  }
});
exports.updateOrder = catchAsync(async (req, res) => {

  const orderId = req.params.id;
  const order = await Order.findById(orderId);

  if (!order) throw new AppError(`Order not found`, 404);

  if (!["pending", "preparing"].includes(order.status))
    throw new AppError(`Order cannot be updated in this status`, 400);

   
  try {
    const { error, value } = UpdatedOrder.validate(req.body, { abortEarly: false });
    if (error) return res.status(400).json({ errors: error.details });

    let total = 0;

     
    for (const oldItem of order.products) {
      await Product.findByIdAndUpdate(
        oldItem._id,
        { $inc: { stock: oldItem.quantity, salesCount: -oldItem.quantity } },
      );
    }

    
    for (const item of value.products) {

      const product = await Product.findOneAndUpdate(
        {
          _id: item._id,
          stock: { $gte: item.quantity }
        },
        { $inc: { stock: -item.quantity, salesCount: item.quantity } },
        {  new: true }
      );

      if (!product)
        throw new Error(`Product ${item._id} not found or insufficient stock`);

      if (product.price !== item.price)
        throw new Error(`Price of product ${item._id} has changed`);

      total += item.price * item.quantity;
    }

    value.totalPrice = total;

    const updatedOrder = await Order.findByIdAndUpdate(orderId, value, {
      
      new: true
    });

    
    res.status(200).json({
      message: "Order updated",
      order: updatedOrder
    });

  } catch (err) {
 
    throw new AppError(err.message, 400);
  }
});




exports.getAllOrders=  catchAsync(async(req,res)=>{
       const myOrders = await Order.find();
    res.status(200).json({message:'all Orders',data:myOrders})
})

exports.getAllOrdersBystatus=  catchAsync(async(req,res)=>{

   const { error, value } = StatusValidate.validate(req.body, { abortEarly: false });
    if (error)   throw new AppError( error.details ,400);
 
   
       const myOrders = await Order.find({status:value.status});
    res.status(200).json({message:`all Orders by status ${value.status}`,data:myOrders})
})



exports.getUserorders = catchAsync(async (req, res) => {
  const userId = req.user._id;

  const myOrders = await Order.find({ "user._id": userId });

  res.status(200).json({
    message: "user Orders",
    data: myOrders
  });
});


exports.getorder=  catchAsync(async(req,res)=>{
    const id = req.params.id;
    const myOrders = await Order.findById(id);
    res.status(200).json({message:'user Orders',data:myOrders})
})
exports.cancelOrderByClient = catchAsync(async (req, res) => {
  const orderId = req.params.id;

  const order = await Order.findById(orderId);
  if (!order) throw new AppError(`Order not found`, 404);

  if (!["pending", "preparing"].includes(order.status))
    throw new AppError(`Cannot cancel order not in pending/preparing`, 400);

  
  try { 
    for (const item of order.products) {
      await Product.findByIdAndUpdate(
        item._id,
        {
          $inc: {
            stock: item.quantity,
            salesCount: -item.quantity
          },
        },
       
      );
    }

     
    order.status = "cancelByClient";
    await order.save()

    
    res.status(200).json({
      message: "Order canceled successfully",
      order
    });

  } catch (err) {
 
    throw new AppError(err.message, 400);
  }
});

exports.changeStatusByAdmin = catchAsync(async (req, res) => {
  const { error, value } = changeStatusByAdminValidate.validate(req.body, {
    abortEarly: false,
  });
  if (error) throw new AppError(error.details, 400);

  const orderId = req.params.id;
  const newStatus = value.status;

  const order = await Order.findById(orderId);
  if (!order) throw new AppError(`Order not found`, 404);

  
  if (["delivered", "refunded", "cancelByAdmin", "cancelByClient"].includes(order.status)) {
    throw new AppError(`Cannot change status of a completed/canceled order`, 400);
  }

 

  try {

   
    if (["cancelByAdmin", "refunded"].includes(newStatus)) {
      for (const item of order.products) {
        await Product.findByIdAndUpdate(
          item._id,
          {
            $inc: {
              stock: item.quantity,
              salesCount: -item.quantity,
            },
          },
         
        );
      }
    }
 
    order.status = newStatus;


    res.status(200).json({
      message: `Order status changed to ${newStatus}`,
      order,
    });

  } catch (err) {

    throw new AppError(err.message, 400);
  }
});