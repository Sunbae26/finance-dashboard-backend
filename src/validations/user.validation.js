const Joi = require('joi');
const { ROLES, USER_STATUS } = require('../utils/constants');

const updateRoleSchema = Joi.object({
  role: Joi.string()
    .valid(...Object.values(ROLES))
    .required()
    .messages({
      'any.only': 'Role must be one of: viewer, analyst, admin',
      'any.required': 'Role is required',
    }),
});

const updateStatusSchema = Joi.object({
  status: Joi.string()
    .valid(...Object.values(USER_STATUS))
    .required()
    .messages({
      'any.only': 'Status must be one of: active, inactive',
      'any.required': 'Status is required',
    }),
});

module.exports = {
  updateRoleSchema,
  updateStatusSchema,
};
