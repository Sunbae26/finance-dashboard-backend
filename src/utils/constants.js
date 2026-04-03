const ROLES = {
  VIEWER: 'viewer',
  ANALYST: 'analyst',
  ADMIN: 'admin',
};

const RECORD_TYPES = {
  INCOME: 'income',
  EXPENSE: 'expense',
};

const CATEGORIES = {
  SALARY: 'salary',
  FREELANCE: 'freelance',
  INVESTMENT: 'investment',
  BONUS: 'bonus',
  OTHER_INCOME: 'other_income',

  FOOD: 'food',
  RENT: 'rent',
  UTILITIES: 'utilities',
  TRANSPORT: 'transport',
  HEALTHCARE: 'healthcare',
  ENTERTAINMENT: 'entertainment',
  EDUCATION: 'education',
  SHOPPING: 'shopping',
  TRAVEL: 'travel',
  OTHER_EXPENSE: 'other_expense',
};

const USER_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
};

const ROLE_HIERARCHY = {
  [ROLES.VIEWER]: 1,
  [ROLES.ANALYST]: 2,
  [ROLES.ADMIN]: 3,
};

module.exports = {
  ROLES,
  RECORD_TYPES,
  CATEGORIES,
  USER_STATUS,
  ROLE_HIERARCHY,
};
