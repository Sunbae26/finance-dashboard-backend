const User = require('../models/User');
const ApiError = require('../utils/ApiError');

class UserService {
  async getAllUsers({ page = 1, limit = 10, role, status }) {
    const query = {};

    if (role) query.role = role;
    if (status) query.status = status;

    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      User.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
      User.countDocuments(query),
    ]);

    return { users, total, page, limit };
  }

  async getUserById(userId) {
    const user = await User.findById(userId);

    if (!user) {
      throw ApiError.notFound('User not found');
    }

    return user;
  }

  async updateRole(userId, newRole, requestingUserId) {
    if (userId === requestingUserId.toString()) {
      throw ApiError.badRequest('You cannot change your own role');
    }

    const user = await User.findById(userId);

    if (!user) {
      throw ApiError.notFound('User not found');
    }

    user.role = newRole;
    await user.save();

    return user;
  }

  async updateStatus(userId, newStatus, requestingUserId) {
    if (userId === requestingUserId.toString()) {
      throw ApiError.badRequest('You cannot change your own status');
    }

    const user = await User.findById(userId);

    if (!user) {
      throw ApiError.notFound('User not found');
    }

    user.status = newStatus;
    await user.save();

    return user;
  }
}

module.exports = new UserService();
