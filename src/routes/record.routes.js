const express = require('express');
const router = express.Router();
const {
  createRecord,
  getRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
} = require('../controllers/record.controller');
const { protect, authorize } = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const {
  createRecordSchema,
  updateRecordSchema,
  queryRecordSchema,
} = require('../validations/record.validation');
const { ROLES } = require('../utils/constants');

router.use(protect);

/**
 * @swagger
 * tags:
 *   name: Records
 *   description: Financial records management
 */

/**
 * @swagger
 * /records:
 *   post:
 *     summary: Create a new financial record
 *     tags: [Records]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [amount, type, category]
 *             properties:
 *               amount:
 *                 type: number
 *                 example: 5000
 *               type:
 *                 type: string
 *                 enum: [income, expense]
 *                 example: income
 *               category:
 *                 type: string
 *                 enum: [salary, freelance, investment, bonus, other_income, food, rent, utilities, transport, healthcare, entertainment, education, shopping, travel, other_expense]
 *                 example: salary
 *               date:
 *                 type: string
 *                 format: date
 *                 example: "2025-04-01"
 *               description:
 *                 type: string
 *                 example: Monthly salary payment
 *     responses:
 *       201:
 *         description: Record created successfully
 *       400:
 *         description: Validation error
 *       403:
 *         description: Not authorized (admin only)
 */
router.post(
  '/',
  authorize(ROLES.ADMIN),
  validate(createRecordSchema),
  createRecord
);

/**
 * @swagger
 * /records:
 *   get:
 *     summary: Get all records with filters, search & pagination
 *     tags: [Records]
 *     parameters:
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [income, expense]
 *         description: Filter by type
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter by category
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter from date (ISO format)
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter to date (ISO format)
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search in description
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Results per page
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           enum: [date, amount, createdAt]
 *           default: date
 *         description: Sort field
 *       - in: query
 *         name: sortOrder
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: desc
 *         description: Sort direction
 *     responses:
 *       200:
 *         description: Records retrieved successfully
 *       403:
 *         description: Not authorized (analyst or admin only)
 */
router.get(
  '/',
  authorize(ROLES.ADMIN, ROLES.ANALYST),
  validate(queryRecordSchema, 'query'),
  getRecords
);

/**
 * @swagger
 * /records/{id}:
 *   get:
 *     summary: Get a single record by ID
 *     tags: [Records]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Record ID
 *     responses:
 *       200:
 *         description: Record retrieved successfully
 *       404:
 *         description: Record not found
 */
router.get(
  '/:id',
  authorize(ROLES.ADMIN, ROLES.ANALYST),
  getRecordById
);

/**
 * @swagger
 * /records/{id}:
 *   put:
 *     summary: Update a financial record
 *     tags: [Records]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Record ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               amount:
 *                 type: number
 *                 example: 6000
 *               type:
 *                 type: string
 *                 enum: [income, expense]
 *               category:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Record updated successfully
 *       400:
 *         description: Validation error
 *       403:
 *         description: Not authorized (admin only)
 *       404:
 *         description: Record not found
 */
router.put(
  '/:id',
  authorize(ROLES.ADMIN),
  validate(updateRecordSchema),
  updateRecord
);

/**
 * @swagger
 * /records/{id}:
 *   delete:
 *     summary: Soft delete a financial record
 *     tags: [Records]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Record ID
 *     responses:
 *       200:
 *         description: Record deleted successfully (soft delete)
 *       403:
 *         description: Not authorized (admin only)
 *       404:
 *         description: Record not found
 */
router.delete(
  '/:id',
  authorize(ROLES.ADMIN),
  deleteRecord
);

module.exports = router;
