const endpointService = require("../services/endpointService");

const endpointController = {
  getAll: async (req, res, next) => {
    try {
      const endpoints = await endpointService.getAll();
      res.json({ success: true, data: endpoints });
    } catch (err) {
      next(err);
    }
  },

  getById: async (req, res, next) => {
    try {
      const endpoint = await endpointService.getById(req.params.id);
      res.json({ success: true, data: endpoint });
    } catch (err) {
      next(err);
    }
  },

  create: async (req, res, next) => {
    try {
      const endpoint = await endpointService.create(req.body);
      res.status(201).json({ success: true, data: endpoint });
    } catch (err) {
      next(err);
    }
  },

  update: async (req, res, next) => {
    try {
      const endpoint = await endpointService.update(req.params.id, req.body);
      res.json({ success: true, data: endpoint });
    } catch (err) {
      next(err);
    }
  },

  remove: async (req, res, next) => {
    try {
      await endpointService.remove(req.params.id);
      res.json({ success: true, message: "Endpoint deleted" });
    } catch (err) {
      next(err);
    }
  },

  getLogs: async (req, res, next) => {
    try {
      const limit = parseInt(req.query.limit) || 10;
      const logs = await endpointService.getLogs(req.params.id, limit);
      res.json({ success: true, data: logs });
    } catch (err) {
      next(err);
    }
  },

  getHistory: async (req, res, next) => {
    try {
      const logs = await endpointService.getHistory(req.params.id);
      res.json({ success: true, data: logs });
    } catch (err) {
      next(err);
    }
  },
};

module.exports = endpointController;
