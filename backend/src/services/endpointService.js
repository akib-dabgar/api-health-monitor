const endpointRepository = require("../repositories/endpointRepository");
const logRepository = require("../repositories/logRepository");
const { checkEndpoint } = require("./monitorService");

const endpointService = {
  getAll: () => endpointRepository.findAll(),

  getById: async (id) => {
    const endpoint = await endpointRepository.findById(id);
    if (!endpoint) throw { status: 404, message: "Endpoint not found" };
    return endpoint;
  },

  create: async (data) => {
    const endpoint = await endpointRepository.create(data);
    // Run an immediate check after adding
    checkEndpoint(endpoint).catch(() => {});
    return endpoint;
  },

  update: async (id, data) => {
    const endpoint = await endpointRepository.updateById(id, data);
    if (!endpoint) throw { status: 404, message: "Endpoint not found" };
    return endpoint;
  },

  remove: async (id) => {
    const endpoint = await endpointRepository.deleteById(id);
    if (!endpoint) throw { status: 404, message: "Endpoint not found" };
    await logRepository.deleteByEndpointId(id);
    return endpoint;
  },

  getLogs: (id, limit) => logRepository.findByEndpointId(id, limit),

  getHistory: (id) => logRepository.findRecentByEndpointId(id, 50),
};

module.exports = endpointService;
