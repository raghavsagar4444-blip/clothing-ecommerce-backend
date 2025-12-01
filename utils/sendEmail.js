import nodemailer from "nodemailer";

const sendOrderEmail = async (order, user) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  const itemLines = order.items
    .map(item => `${item.name} (${item.size}) x${item.qty} - ₹${item.price}`)
    .join("<br>");

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: user.email,
    subject: `Order Confirmation - #${order._id}`,
    html: `
      <h2>Thank you for your order!</h2>
      <p>Order ID: ${order._id}</p>
      <p>Total Paid: ₹${order.totalPrice}</p>
      <h3>Items:</h3>
      ${itemLines}
      <br><br>
      <p>We hope to see you again soon! 👕🛍️</p>
    `
  };

  await transporter.sendMail(mailOptions);
};

export default sendOrderEmail;
