const Joi = require('joi');

const validateBody = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
    if (error) {
      const errorMessage = error.details.map(detail => detail.message).join(', ');
      return res.status(400).json({ message: `Validation Error: ${errorMessage}`, details: error.details });
    }
    req.body = value;
    next();
  };
};

const loginSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.email': 'Please enter a valid email address',
    'any.required': 'Email address is required'
  }),
  password: Joi.string().min(6).required().messages({
    'string.min': 'Password must be at least 6 characters long',
    'any.required': 'Password is required'
  })
});

const buyerSchema = Joi.object({
  name: Joi.string().trim().required().messages({
    'any.required': 'Buyer full name is required'
  }),
  phone: Joi.string().trim().min(10).max(15).required().messages({
    'string.min': 'Contact phone number must be at least 10 digits',
    'any.required': 'Contact phone number is required'
  }),
  email: Joi.string().email().allow('', null),
  address: Joi.string().allow('', null),
  medicalHistory: Joi.string().allow('', null),
  allergies: Joi.string().allow('', null)
});

const medicineSchema = Joi.object({
  name: Joi.string().trim().required(),
  genericName: Joi.string().trim().allow('', null),
  category: Joi.string().trim().allow('', null),
  rackLocation: Joi.string().trim().allow('', null),
  sku: Joi.string().trim().required(),
  batchNumber: Joi.string().trim().required(),
  quantity: Joi.number().min(0).default(0),
  lowStockThreshold: Joi.number().min(1).default(15),
  price: Joi.number().min(0).required(),
  expiryDate: Joi.date().required()
});

module.exports = {
  validateBody,
  loginSchema,
  buyerSchema,
  medicineSchema
};
