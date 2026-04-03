const dotenv = require('dotenv');
dotenv.config();

const mongoose = require('mongoose');
const User = require('./models/User');
const Record = require('./models/Record');
const { ROLES, RECORD_TYPES, CATEGORIES, USER_STATUS } = require('./utils/constants');

const connectDB = require('./config/db');

const users = [
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'password123',
    role: ROLES.ADMIN,
    status: USER_STATUS.ACTIVE,
  },
  {
    name: 'Analyst User',
    email: 'analyst@example.com',
    password: 'password123',
    role: ROLES.ANALYST,
    status: USER_STATUS.ACTIVE,
  },
  {
    name: 'Viewer User',
    email: 'viewer@example.com',
    password: 'password123',
    role: ROLES.VIEWER,
    status: USER_STATUS.ACTIVE,
  },
  {
    name: 'Inactive User',
    email: 'inactive@example.com',
    password: 'password123',
    role: ROLES.VIEWER,
    status: USER_STATUS.INACTIVE,
  },
];

const randomDate = () => {
  const now = new Date();
  const monthsAgo = Math.floor(Math.random() * 12);
  const day = Math.floor(Math.random() * 28) + 1;
  return new Date(now.getFullYear(), now.getMonth() - monthsAgo, day);
};

const generateRecords = (adminId) => {
  const records = [
    { amount: 75000, type: RECORD_TYPES.INCOME, category: CATEGORIES.SALARY, date: new Date('2025-04-01'), description: 'Monthly salary - April 2025' },
    { amount: 75000, type: RECORD_TYPES.INCOME, category: CATEGORIES.SALARY, date: new Date('2025-03-01'), description: 'Monthly salary - March 2025' },
    { amount: 75000, type: RECORD_TYPES.INCOME, category: CATEGORIES.SALARY, date: new Date('2025-02-01'), description: 'Monthly salary - February 2025' },
    { amount: 75000, type: RECORD_TYPES.INCOME, category: CATEGORIES.SALARY, date: new Date('2025-01-01'), description: 'Monthly salary - January 2025' },
    { amount: 75000, type: RECORD_TYPES.INCOME, category: CATEGORIES.SALARY, date: new Date('2024-12-01'), description: 'Monthly salary - December 2024' },
    { amount: 75000, type: RECORD_TYPES.INCOME, category: CATEGORIES.SALARY, date: new Date('2024-11-01'), description: 'Monthly salary - November 2024' },
    { amount: 15000, type: RECORD_TYPES.INCOME, category: CATEGORIES.FREELANCE, date: new Date('2025-03-15'), description: 'Freelance web development project' },
    { amount: 8000, type: RECORD_TYPES.INCOME, category: CATEGORIES.FREELANCE, date: new Date('2025-01-20'), description: 'Logo design freelance work' },
    { amount: 25000, type: RECORD_TYPES.INCOME, category: CATEGORIES.BONUS, date: new Date('2025-03-28'), description: 'Q1 performance bonus' },
    { amount: 5000, type: RECORD_TYPES.INCOME, category: CATEGORIES.INVESTMENT, date: new Date('2025-02-15'), description: 'Stock dividend - TCS' },
    { amount: 3500, type: RECORD_TYPES.INCOME, category: CATEGORIES.INVESTMENT, date: new Date('2024-12-20'), description: 'Mutual fund returns' },
    { amount: 2000, type: RECORD_TYPES.INCOME, category: CATEGORIES.OTHER_INCOME, date: new Date('2025-02-10'), description: 'Cashback rewards' },

    { amount: 18000, type: RECORD_TYPES.EXPENSE, category: CATEGORIES.RENT, date: new Date('2025-04-01'), description: 'Monthly rent payment' },
    { amount: 18000, type: RECORD_TYPES.EXPENSE, category: CATEGORIES.RENT, date: new Date('2025-03-01'), description: 'Monthly rent payment' },
    { amount: 18000, type: RECORD_TYPES.EXPENSE, category: CATEGORIES.RENT, date: new Date('2025-02-01'), description: 'Monthly rent payment' },
    { amount: 18000, type: RECORD_TYPES.EXPENSE, category: CATEGORIES.RENT, date: new Date('2025-01-01'), description: 'Monthly rent payment' },
    { amount: 18000, type: RECORD_TYPES.EXPENSE, category: CATEGORIES.RENT, date: new Date('2024-12-01'), description: 'Monthly rent payment' },
    { amount: 18000, type: RECORD_TYPES.EXPENSE, category: CATEGORIES.RENT, date: new Date('2024-11-01'), description: 'Monthly rent payment' },
    { amount: 6500, type: RECORD_TYPES.EXPENSE, category: CATEGORIES.FOOD, date: new Date('2025-04-02'), description: 'Groceries and dining out' },
    { amount: 5800, type: RECORD_TYPES.EXPENSE, category: CATEGORIES.FOOD, date: new Date('2025-03-10'), description: 'Monthly groceries' },
    { amount: 7200, type: RECORD_TYPES.EXPENSE, category: CATEGORIES.FOOD, date: new Date('2025-02-14'), description: 'Groceries + Valentine dinner' },
    { amount: 5500, type: RECORD_TYPES.EXPENSE, category: CATEGORIES.FOOD, date: new Date('2025-01-08'), description: 'Monthly groceries' },
    { amount: 3500, type: RECORD_TYPES.EXPENSE, category: CATEGORIES.UTILITIES, date: new Date('2025-03-05'), description: 'Electricity and water bill' },
    { amount: 3200, type: RECORD_TYPES.EXPENSE, category: CATEGORIES.UTILITIES, date: new Date('2025-02-05'), description: 'Electricity and water bill' },
    { amount: 3800, type: RECORD_TYPES.EXPENSE, category: CATEGORIES.UTILITIES, date: new Date('2025-01-05'), description: 'Electricity bill + internet' },
    { amount: 2500, type: RECORD_TYPES.EXPENSE, category: CATEGORIES.TRANSPORT, date: new Date('2025-03-12'), description: 'Petrol and Ola rides' },
    { amount: 1800, type: RECORD_TYPES.EXPENSE, category: CATEGORIES.TRANSPORT, date: new Date('2025-02-18'), description: 'Monthly transport expenses' },
    { amount: 4500, type: RECORD_TYPES.EXPENSE, category: CATEGORIES.HEALTHCARE, date: new Date('2025-01-22'), description: 'Health checkup and medicines' },
    { amount: 3000, type: RECORD_TYPES.EXPENSE, category: CATEGORIES.ENTERTAINMENT, date: new Date('2025-03-20'), description: 'Netflix, Spotify, movie tickets' },
    { amount: 2500, type: RECORD_TYPES.EXPENSE, category: CATEGORIES.ENTERTAINMENT, date: new Date('2025-01-15'), description: 'Gaming subscription + concert' },
    { amount: 12000, type: RECORD_TYPES.EXPENSE, category: CATEGORIES.EDUCATION, date: new Date('2025-02-01'), description: 'Online course - System Design' },
    { amount: 8500, type: RECORD_TYPES.EXPENSE, category: CATEGORIES.SHOPPING, date: new Date('2025-03-25'), description: 'New headphones and clothes' },
    { amount: 15000, type: RECORD_TYPES.EXPENSE, category: CATEGORIES.TRAVEL, date: new Date('2025-02-22'), description: 'Weekend trip to Pondicherry' },
    { amount: 1500, type: RECORD_TYPES.EXPENSE, category: CATEGORIES.OTHER_EXPENSE, date: new Date('2025-03-30'), description: 'Miscellaneous expenses' },
  ];

  return records.map((record) => ({
    ...record,
    createdBy: adminId,
  }));
};

const seedDatabase = async () => {
  try {
    await connectDB();

    console.log('🗑️  Clearing existing data...');
    await User.deleteMany({});
    await Record.deleteMany({});

    console.log('👤 Creating demo users...');
    const createdUsers = await User.create(users);
    const adminUser = createdUsers.find((u) => u.role === ROLES.ADMIN);

    console.log('   ✅ Admin:    admin@example.com / password123');
    console.log('   ✅ Analyst:  analyst@example.com / password123');
    console.log('   ✅ Viewer:   viewer@example.com / password123');
    console.log('   ✅ Inactive: inactive@example.com / password123');

    console.log('\n💰 Creating demo financial records...');
    const records = generateRecords(adminUser._id);
    await Record.create(records);
    console.log(`   ✅ Created ${records.length} financial records`);

    const incomeRecords = records.filter((r) => r.type === RECORD_TYPES.INCOME);
    const expenseRecords = records.filter((r) => r.type === RECORD_TYPES.EXPENSE);
    const totalIncome = incomeRecords.reduce((sum, r) => sum + r.amount, 0);
    const totalExpenses = expenseRecords.reduce((sum, r) => sum + r.amount, 0);

    console.log('\n📊 Seed Data Summary:');
    console.log(`   Users:          ${createdUsers.length}`);
    console.log(`   Records:        ${records.length}`);
    console.log(`   Income Records: ${incomeRecords.length} (₹${totalIncome.toLocaleString()})`);
    console.log(`   Expense Records: ${expenseRecords.length} (₹${totalExpenses.toLocaleString()})`);
    console.log(`   Net Balance:    ₹${(totalIncome - totalExpenses).toLocaleString()}`);

    console.log('\n✅ Database seeded successfully!');
    console.log('🚀 Run "npm run dev" to start the server\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
};

seedDatabase();
