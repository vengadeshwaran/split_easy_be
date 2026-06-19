const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/db');
require('dotenv').config();

const authRoutes = require('./routes/auth.route');
const groupRoutes = require('./routes/group.route');
const expenseRoutes = require('./routes/expense.route');
const settlementRoutes = require('./routes/settlement.route');
const mailRoutes = require('./routes/mail.route');
const contactRoutes = require('./routes/contact.route');
const userRoutes = require('./routes/user.route');
const paymentRequestRoutes = require('./routes/payment_request.route');

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/expenses', expenseRoutes);
app.use('/api/settlements', settlementRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/users', userRoutes);
app.use('/api/payment-requests', paymentRequestRoutes);
app.use('/api', mailRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
