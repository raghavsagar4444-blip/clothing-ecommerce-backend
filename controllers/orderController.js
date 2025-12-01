import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import User from "../models/User.js";
import sendOrderEmail from "../utils/sendEmail.js";

export const placeOrder = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate("items.product");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const user = await User.findById(req.user.id); // Fetch user from DB

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const orderItems = cart.items.map((item) => ({
      product: item.product._id,
      name: item.product.name,
      size: item.size,
      qty: item.qty,
      price: item.product.price
    }));

    const totalPrice = orderItems.reduce(
      (sum, item) => sum + item.qty * item.price,
      0
    );

    const order = await Order.create({
      user: req.user.id,
      items: orderItems,
      totalPrice,
    });

    // Clear cart
    cart.items = [];
    await cart.save();

    // Send confirmation email with real user email
    await sendOrderEmail(order, { email: user.email });

    res.json({
      message: "Order placed successfully",
      order,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
