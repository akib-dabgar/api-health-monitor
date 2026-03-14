const Endpoint = require("../models/Endpoint");

const endpointRepository = {
  findAll: () => Endpoint.find().sort({ createdAt: -1 }),

  findById: (id) => Endpoint.findById(id),

  findAllActive: () => Endpoint.find({ isActive: true }),

  create: (data) => Endpoint.create(data),

  updateById: (id, data) =>
    Endpoint.findByIdAndUpdate(id, data, { new: true, runValidators: true }),

  deleteById: (id) => Endpoint.findByIdAndDelete(id),

  updateStatus: (id, status, responseTime) =>
    Endpoint.findByIdAndUpdate(
      id,
      {
        lastStatus: status,
        lastResponseTime: responseTime,
        lastCheckedAt: new Date(),
      },
      { new: true },
    ),
};

module.exports = endpointRepository;
