const dashboardService = require('../services/dashboard.service');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');

const getSummary = asyncHandler(async (req, res) => {
  const summary = await dashboardService.getSummary();

  ApiResponse.success(res, {
    message: 'Dashboard summary retrieved',
    data: summary,
  });
});

const getCategoryBreakdown = asyncHandler(async (req, res) => {
  const breakdown = await dashboardService.getCategoryBreakdown();

  ApiResponse.success(res, {
    message: 'Category breakdown retrieved',
    data: breakdown,
  });
});

const getMonthlyTrends = asyncHandler(async (req, res) => {
  const trends = await dashboardService.getMonthlyTrends();

  ApiResponse.success(res, {
    message: 'Monthly trends retrieved',
    data: trends,
  });
});

const getWeeklyTrends = asyncHandler(async (req, res) => {
  const trends = await dashboardService.getWeeklyTrends();

  ApiResponse.success(res, {
    message: 'Weekly trends retrieved',
    data: trends,
  });
});

const getRecentActivity = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 10;
  const activity = await dashboardService.getRecentActivity(limit);

  ApiResponse.success(res, {
    message: 'Recent activity retrieved',
    data: activity,
  });
});

module.exports = {
  getSummary,
  getCategoryBreakdown,
  getMonthlyTrends,
  getWeeklyTrends,
  getRecentActivity,
};
