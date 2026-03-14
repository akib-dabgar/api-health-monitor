const cron = require("node-cron");
const { runHealthChecks } = require("../services/monitorService");

const startMonitorJob = () => {
  // Runs every minute
  cron.schedule("* * * * *", async () => {
    try {
      await runHealthChecks();
    } catch (err) {
      console.error("[MonitorJob] Error:", err.message);
    }
  });

  console.log("[MonitorJob] Health check scheduler started (every 1 minute)");
};

module.exports = startMonitorJob;
