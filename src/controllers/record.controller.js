const recordService = require('../services/record.service');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');

const createRecord = asyncHandler(async (req, res) => {
  const record = await recordService.createRecord(req.body, req.user._id);

  ApiResponse.created(res, {
    message: 'Financial record created successfully',
    data: { record },
  });
});

const getRecords = asyncHandler(async (req, res) => {
  const result = await recordService.getRecords(req.query);

  ApiResponse.paginated(res, {
    message: 'Records retrieved successfully',
    data: result.records,
    page: result.page,
    limit: result.limit,
    total: result.total,
  });
});

const getRecordById = asyncHandler(async (req, res) => {
  const record = await recordService.getRecordById(req.params.id);

  ApiResponse.success(res, {
    message: 'Record retrieved successfully',
    data: { record },
  });
});

const updateRecord = asyncHandler(async (req, res) => {
  const record = await recordService.updateRecord(req.params.id, req.body);

  ApiResponse.success(res, {
    message: 'Record updated successfully',
    data: { record },
  });
});

const deleteRecord = asyncHandler(async (req, res) => {
  await recordService.deleteRecord(req.params.id);

  ApiResponse.success(res, {
    message: 'Record deleted successfully (soft delete)',
    data: null,
  });
});

module.exports = { createRecord, getRecords, getRecordById, updateRecord, deleteRecord };
