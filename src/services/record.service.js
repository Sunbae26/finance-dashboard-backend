const Record = require('../models/Record');
const ApiError = require('../utils/ApiError');

class RecordService {
  async createRecord(data, userId) {
    const record = await Record.create({
      ...data,
      createdBy: userId,
    });

    return record;
  }

  async getRecords({ type, category, startDate, endDate, search, page = 1, limit = 10, sortBy = 'date', sortOrder = 'desc' }) {
    const query = { deletedAt: null };

    if (type) query.type = type;

    if (category) query.category = category;

    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    if (search) {
      query.$text = { $search: search };
    }

    const sort = {};
    sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

    const skip = (page - 1) * limit;

    const [records, total] = await Promise.all([
      Record.find(query)
        .populate('createdBy', 'name email role')
        .sort(sort)
        .skip(skip)
        .limit(limit),
      Record.countDocuments(query),
    ]);

    return { records, total, page, limit };
  }

  async getRecordById(recordId) {
    const record = await Record.findOne({ _id: recordId, deletedAt: null })
      .populate('createdBy', 'name email role');

    if (!record) {
      throw ApiError.notFound('Record not found');
    }

    return record;
  }

  async updateRecord(recordId, data) {
    const record = await Record.findOne({ _id: recordId, deletedAt: null });

    if (!record) {
      throw ApiError.notFound('Record not found');
    }

    Object.keys(data).forEach((key) => {
      record[key] = data[key];
    });

    await record.save();

    return Record.findById(record._id).populate('createdBy', 'name email role');
  }

  async deleteRecord(recordId) {
    const record = await Record.findOne({ _id: recordId, deletedAt: null });

    if (!record) {
      throw ApiError.notFound('Record not found');
    }

    await record.softDelete();

    return { message: 'Record deleted successfully' };
  }
}

module.exports = new RecordService();
