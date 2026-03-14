const axios = require("axios");
const endpointRepository = require("../repositories/endpointRepository");
const logRepository = require("../repositories/logRepository");

const checkEndpoint = async (endpoint) => {
  const start = Date.now();
  let status = "DOWN";
  let responseTime = null;
  let statusCode = null;
  let error = null;

  try {
    const response = await axios.get(endpoint.url, { timeout: 10000 });
    responseTime = Date.now() - start;
    statusCode = response.status;
    status = response.status < 400 ? "UP" : "DOWN";
  } catch (err) {
    responseTime = Date.now() - start;
    error = err.code === "ECONNABORTED" ? "Timeout" : err.message;
    statusCode = err.response?.status || null;
    status = "DOWN";
  }

  await Promise.all([
    logRepository.create({
      endpointId: endpoint._id,
      status,
      responseTime,
      statusCode,
      error,
    }),
    endpointRepository.updateStatus(endpoint._id, status, responseTime),
  ]);

  return { endpointId: endpoint._id, status, responseTime };
};

const runHealthChecks = async () => {
  const endpoints = await endpointRepository.findAllActive();
  if (!endpoints.length) return;

  console.log(`[Monitor] Checking ${endpoints.length} endpoint(s)...`);
  const results = await Promise.allSettled(endpoints.map(checkEndpoint));
  results.forEach((r, i) => {
    if (r.status === "fulfilled") {
      console.log(
        `[Monitor] ${endpoints[i].name}: ${r.value.status} (${r.value.responseTime}ms)`,
      );
    } else {
      console.error(`[Monitor] ${endpoints[i].name}: Error - ${r.reason}`);
    }
  });
};

module.exports = { checkEndpoint, runHealthChecks };
