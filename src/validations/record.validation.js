const Joi = require('joi');
const { RECORD_TYPES, CATEGORIES } = require('../utils/constants');

const createRecordSchema = Joi.object({
  amount: Joi.number().positive().precision(2).required().messages({
    'number.base': 'Amount must be a number',
    'number.positive': 'Amount must be greater than 0',
    'any.required': 'Amount is required',
  }),
  type: Joi.string()
    .valid(...Object.values(RECORD_TYPES))
    .required()
    .messages({
      'any.only': 'Type must be either: income or expense',
      'any.required': 'Type is required',
    }),
  category: Joi.string()
    .valid(...Object.values(CATEGORIES))
    .required()
    .messages({
      'any.only': 'Invalid category',
      'any.required': 'Category is required',
    }),
  date: Joi.date().iso().default(Date.now).messages({
    'date.format': 'Date must be a valid ISO date',
  }),
  description: Joi.string().trim().max(500).allow('').default('').messages({
    'string.max': 'Description cannot exceed 500 characters',
  }),
});

const updateRecordSchema = Joi.object({
  amount: Joi.number().positive().precision(2).messages({
    'number.base': 'Amount must be a number',
    'number.positive': 'Amount must be greater than 0',
  }),
  type: Joi.string()
    .valid(...Object.values(RECORD_TYPES))
    .messages({
      'any.only': 'Type must be either: income or expense',
    }),
  category: Joi.string()
    .valid(...Object.values(CATEGORIES))
    .messages({
      'any.only': 'Invalid category',
    }),
  date: Joi.date().iso().messages({
    'date.format': 'Date must be a valid ISO date',
  }),
  description: Joi.string().trim().max(500).allow('').messages({
    'string.max': 'Description cannot exceed 500 characters',
  }),
})
  .min(1)
  .messages({
    'object.min': 'At least one field is required for update',
  });

const queryRecordSchema = Joi.object({
  type: Joi.string().valid(...Object.values(RECORD_TYPES)),
  category: Joi.string().valid(...Object.values(CATEGORIES)),
  startDate: Joi.date().iso(),
  endDate: Joi.date().iso().min(Joi.ref('startDate')).messages({
    'date.min': 'End date must be after start date',
  }),
  search: Joi.string().trim().max(100),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  sortBy: Joi.string().valid('date', 'amount', 'createdAt').default('date'),
  sortOrder: Joi.string().valid('asc', 'desc').default('desc'),
});

module.exports = {
  createRecordSchema,
  updateRecordSchema,
  queryRecordSchema,
};
