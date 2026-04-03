const Record = require('../models/Record');

class DashboardService {
  async getSummary() {
    const result = await Record.aggregate([
      { $match: { deletedAt: null } },
      {
        $group: {
          _id: null,
          totalIncome: {
            $sum: { $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0] },
          },
          totalExpenses: {
            $sum: { $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0] },
          },
          totalRecords: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          totalIncome: { $round: ['$totalIncome', 2] },
          totalExpenses: { $round: ['$totalExpenses', 2] },
          netBalance: { $round: [{ $subtract: ['$totalIncome', '$totalExpenses'] }, 2] },
          totalRecords: 1,
        },
      },
    ]);

    return result[0] || { totalIncome: 0, totalExpenses: 0, netBalance: 0, totalRecords: 0 };
  }

  async getCategoryBreakdown() {
    const result = await Record.aggregate([
      { $match: { deletedAt: null } },
      {
        $group: {
          _id: { category: '$category', type: '$type' },
          totalAmount: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          category: '$_id.category',
          type: '$_id.type',
          totalAmount: { $round: ['$totalAmount', 2] },
          count: 1,
        },
      },
      { $sort: { totalAmount: -1 } },
    ]);

    return result;
  }

  async getMonthlyTrends() {
    const twelveMonthsAgo = new Date();
    twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 12);

    const result = await Record.aggregate([
      {
        $match: {
          deletedAt: null,
          date: { $gte: twelveMonthsAgo },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: '$date' },
            month: { $month: '$date' },
          },
          income: {
            $sum: { $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0] },
          },
          expenses: {
            $sum: { $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0] },
          },
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          year: '$_id.year',
          month: '$_id.month',
          monthLabel: {
            $dateToString: {
              format: '%Y-%m',
              date: {
                $dateFromParts: { year: '$_id.year', month: '$_id.month', day: 1 },
              },
            },
          },
          income: { $round: ['$income', 2] },
          expenses: { $round: ['$expenses', 2] },
          netBalance: { $round: [{ $subtract: ['$income', '$expenses'] }, 2] },
          count: 1,
        },
      },
      { $sort: { year: 1, month: 1 } },
    ]);

    return result;
  }

  async getRecentActivity(limit = 10) {
    const records = await Record.find({ deletedAt: null })
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 })
      .limit(limit);

    return records;
  }

  async getWeeklyTrends() {
    const eightWeeksAgo = new Date();
    eightWeeksAgo.setDate(eightWeeksAgo.getDate() - 56);

    const result = await Record.aggregate([
      {
        $match: {
          deletedAt: null,
          date: { $gte: eightWeeksAgo },
        },
      },
      {
        $group: {
          _id: {
            year: { $isoWeekYear: '$date' },
            week: { $isoWeek: '$date' },
          },
          income: {
            $sum: { $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0] },
          },
          expenses: {
            $sum: { $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0] },
          },
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          year: '$_id.year',
          week: '$_id.week',
          weekLabel: {
            $concat: ['W', { $toString: '$_id.week' }, '-', { $toString: '$_id.year' }],
          },
          income: { $round: ['$income', 2] },
          expenses: { $round: ['$expenses', 2] },
          netBalance: { $round: [{ $subtract: ['$income', '$expenses'] }, 2] },
          count: 1,
        },
      },
      { $sort: { year: 1, week: 1 } },
    ]);

    return result;
  }
}

module.exports = new DashboardService();
