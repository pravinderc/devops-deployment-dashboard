// Variable to track requests in the last minute
let requestCount = 0;
setInterval(() => {
  requestCount = 0; // Reset every minute for RPM calculation
}, 60000);

export const monitorMiddleware = (io) => (req, res, next) => {
  const start = Date.now();
  requestCount++;

  // This runs when the response is sent to the user
  res.on("finish", () => {
    const duration = Date.now() - start;

    // Push the APM data to the frontend via Socket.io
    io.emit("apm-update", {
      latency: duration,
      rpm: requestCount,
      path: req.path,
      method: req.method,
      status: res.statusCode,
    });
  });

  next();
};
