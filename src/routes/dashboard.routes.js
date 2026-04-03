const express = require("express");
const router = express.Router();
const {
  getSummary,
  getCategoryBreakdown,
  getMonthlyTrends,
  getWeeklyTrends,
  getRecentActivity,
} = require("../controllers/dashboard.controller");
const { protect, authorize } = require("../middlewares/auth");
const { ROLES } = require("../utils/constants");

router.use(protect);

/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Dashboard analytics & summary APIs
 */

/**
 * @swagger
 * /dashboard/summary:
 *   get:
 *     summary: Get overall financial summary (income, expenses, balance)
 *     tags: [Dashboard]
 *     responses:
 *       200:
 *         description: Summary retrieved successfully
 */
router.get(
  "/summary",
  authorize(ROLES.ADMIN, ROLES.ANALYST, ROLES.VIEWER),
  getSummary,
);

/**
 * @swagger
 * /dashboard/category-breakdown:
 *   get:
 *     summary: Get category-wise totals breakdown
 *     tags: [Dashboard]
 *     responses:
 *       200:
 *         description: Category breakdown retrieved
 *       403:
 *         description: Not authorized (analyst or admin only)
 */
router.get(
  "/category-breakdown",
  authorize(ROLES.ADMIN, ROLES.ANALYST),
  getCategoryBreakdown,
);

/**
 * @swagger
 * /dashboard/trends/monthly:
 *   get:
 *     summary: Get monthly income/expense trends (last 12 months)
 *     tags: [Dashboard]
 *     responses:
 *       200:
 *         description: Monthly trends retrieved
 *       403:
 *         description: Not authorized (analyst or admin only)
 */
router.get(
  "/trends/monthly",
  authorize(ROLES.ADMIN, ROLES.ANALYST),
  getMonthlyTrends,
);

/**
 * @swagger
 * /dashboard/trends/weekly:
 *   get:
 *     summary: Get weekly income/expense trends (last 8 weeks)
 *     tags: [Dashboard]
 *     responses:
 *       200:
 *         description: Weekly trends retrieved
 *       403:
 *         description: Not authorized (analyst or admin only)
 */
router.get(
  "/trends/weekly",
  authorize(ROLES.ADMIN, ROLES.ANALYST),
  getWeeklyTrends,
);

/**
 * @swagger
 * /dashboard/recent-activity:
 *   get:
 *     summary: Get recent financial activity
 *     tags: [Dashboard]
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of recent records to return
 *     responses:
 *       200:
 *         description: Recent activity retrieved
 */
router.get(
  "/recent-activity",
  authorize(ROLES.ADMIN, ROLES.ANALYST, ROLES.VIEWER),
  getRecentActivity,
);

module.exports = router;
