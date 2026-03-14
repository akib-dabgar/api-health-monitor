const Log = require("../models/Log");

const logRepository = {
  create: (data) => Log.create(data),

  findByEndpointId: (endpointId, limit = 10) =>
    Log.find({ endpointId }).sort({ checkedAt: -1 }).limit(limit),

  findRecentByEndpointId: (endpointId, limit = 50) =>
    Log.find({ endpointId }).sort({ checkedAt: -1 }).limit(limit),

  deleteByEndpointId: (endpointId) => Log.deleteMany({ endpointId }),
};

module.exports = logRepository;
