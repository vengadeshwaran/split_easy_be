require('dotenv').config();
const bcrypt = require('bcryptjs');
const { connectDB } = require('../config/db');
const User = require('../models/user.model');

const ADMIN = {
  name: 'admin',
  email: 'vengadeshwaran2061992@gmail.com',
  password: 'Pass@123',
  phone_number: '0000000000',
};

const run = async () => {
  await connectDB();

  const hashed = await bcrypt.hash(ADMIN.password, 12);

  const [user, created] = await User.findOrCreate({
    where: { email: ADMIN.email },
    defaults: {
      name: ADMIN.name,
      email: ADMIN.email,
      password: hashed,
      phone_number: ADMIN.phone_number,
      is_admin: true,
      status: 'active',
    },
  });

  if (!created) {
    await user.update({ is_admin: true, name: ADMIN.name, status: 'active' });
    console.log(`Updated existing user "${ADMIN.email}" → is_admin = true`);
  } else {
    console.log(`Created admin user "${ADMIN.email}"`);
  }

  process.exit(0);
};

run().catch((err) => {
  console.error('Admin seed failed:', err.message);
  process.exit(1);
});
