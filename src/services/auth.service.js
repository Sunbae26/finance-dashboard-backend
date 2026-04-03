const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const { USER_STATUS } = require('../utils/constants');

class AuthService {
  async register({ name, email, password, role }) {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw ApiError.conflict('A user with this email already exists');
    }

    const user = await User.create({ name, email, password, role });

    const token = user.generateToken();

    return { user, token };
  }

  async login({ email, password }) {
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    if (user.status === USER_STATUS.INACTIVE) {
      throw ApiError.forbidden('Your account has been deactivated. Contact an admin.');
    }

    const isPasswordCorrect = await user.comparePassword(password);
    if (!isPasswordCorrect) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    const token = user.generateToken();

    return { user, token };
  }

  async getProfile(userId) {
    const user = await User.findById(userId);

    if (!user) {
      throw ApiError.notFound('User not found');
    }

    return user;
  }
}

module.exports = new AuthService();
