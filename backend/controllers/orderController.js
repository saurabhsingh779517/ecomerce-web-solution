
const order = require('../models/order');

const sendEmail = require('../utils/email');

const createOrder = async (req, res) => {
  

  try {
    const {  items, totalAmount, address, paymentId } = req.body;
    if (!items || !totalAmount || !address || !paymentId) {
      return res.status(400).json({ message: 'Missing required fields' });
    }else{
    const newOrder = await order.create({
      user: req.user._id,
      items,
      totalAmount,
      address,
      paymentId
    });
  }
    await newOrder.save();

    // Send confirmation email
    sendEmail({
      to: user.email,
      subject: 'Order Confirmation',
      text: `Your order for ${product.name} has been placed successfully.`,
    });

    res.status(201).json(newOrder);
  } catch (error) {
    res.status(500).json({ message: 'Error creating order', error });
  }
};



const myOrders = async (req, res) => {
  try {
    const orders = await order.find({ user: req.user._id });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching orders', error });
  }
}; 


const getOrders = async (req, res) => {
  try {
    const orders = await order.find({}).populate('userId', ' id name');
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching orders', error });
  }
};


updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const dOrder = await order.findOne(
      { _id: id }
    );

    if (dOrder) {
      dOrder.status = status;
      await dOrder.save();
    }

    res.status(200).json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: 'Error updating order status', error });
  }
};

module.exports = {
  createOrder,
  getOrders,
  myOrders,
  updateOrderStatus
};