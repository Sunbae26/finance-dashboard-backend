const authService = require('../services/auth.service');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');

const register = asyncHandler(async (req, res) => {
  const { user, token } = await authService.register(req.body);

  ApiResponse.created(res, {
    message: 'User registered successfully',
    data: { user, token },
  });
});

const login = asyncHandler(async (req, res) => {
  const { user, token } = await authService.login(req.body);

  ApiResponse.success(res, {
    message: 'Login successful',
    data: { user, token },
  });
});

const getMe = asyncHandler(async (req, res) => {
  const user = await authService.getProfile(req.user._id);

  ApiResponse.success(res, {
    message: 'User profile retrieved',
    data: { user },
  });
});

module.exports = { register, login, getMe };
