class ApiResponse {
  static success(res, { statusCode = 200, message = 'Success', data = null, meta = null }) {
    const response = {
      success: true,
      message,
      data,
    };

    if (meta) response.meta = meta;

    return res.status(statusCode).json(response);
  }

  static created(res, { message = 'Resource created successfully', data = null }) {
    return ApiResponse.success(res, { statusCode: 201, message, data });
  }

  static error(res, { statusCode = 500, message = 'Internal Server Error', errors = null }) {
    const response = {
      success: false,
      message,
    };

    if (errors) response.errors = errors;

    return res.status(statusCode).json(response);
  }

  static paginated(res, { message = 'Success', data = [], page, limit, total }) {
    return ApiResponse.success(res, {
      message,
      data,
      meta: {
        pagination: {
          currentPage: page,
          perPage: limit,
          totalRecords: total,
          totalPages: Math.ceil(total / limit),
          hasNextPage: page * limit < total,
          hasPrevPage: page > 1,
        },
      },
    });
  }
}

module.exports = ApiResponse;
