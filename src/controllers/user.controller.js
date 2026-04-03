const userService = require('../services/user.service');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');

const getAllUsers = asyncHandler(async (req, res) => {
  const { page, limit, role, status } = req.query;

  const result = await userService.getAllUsers({
    page: parseInt(page) || 1,
    limit: parseInt(limit) || 10,
    role,
    status,
  });

  ApiResponse.paginated(res, {
    message: 'Users retrieved successfully',
    data: result.users,
    page: result.page,
    limit: result.limit,
    total: result.total,
  });
});

const getUserById = asyncHandler(async (req, res) => {
  const user = await userService.getUserById(req.params.id);

  ApiResponse.success(res, {
    message: 'User retrieved successfully',
    data: { user },
  });
});

const updateUserRole = asyncHandler(async (req, res) => {
  const user = await userService.updateRole(
    req.params.id,
    req.body.role,
    req.user._id
  );

  ApiResponse.success(res, {
    message: `User role updated to '${user.role}' successfully`,
    data: { user },
  });
});

const updateUserStatus = asyncHandler(async (req, res) => {
  const user = await userService.updateStatus(
    req.params.id,
    req.body.status,
    req.user._id
  );

  ApiResponse.success(res, {
    message: `User status updated to '${user.status}' successfully`,
    data: { user },
  });
});

module.exports = { getAllUsers, getUserById, updateUserRole, updateUserStatus };
