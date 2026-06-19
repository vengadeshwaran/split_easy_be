require('dotenv').config();
const { sequelize, connectDB } = require('../config/db');

require('../models/user.model');
require('../models/contact.model');
require('../models/group.model');
require('../models/expense.model');
require('../models/settlement.model');
require('../models/payment_request.model');
require('../models/blacklisted_token.model');

const runSeed = async () => {
  await connectDB();

  const tables = Object.keys(sequelize.models);
  console.log('\nTables synced:');
  tables.forEach(t => console.log(`  + ${sequelize.models[t].getTableName()}`));

  console.log('\nSchema sync complete — no demo data inserted.');
  process.exit(0);
};

runSeed().catch((err) => {
  console.error('Schema sync failed:', err.message);
  process.exit(1);
});
