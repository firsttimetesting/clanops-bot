function getTimestamp() {
  return new Date().toISOString();
}

function log(message) {
  console.log(`[${getTimestamp()}] [INFO] ${message}`);
}

function warn(message) {
  console.warn(`[${getTimestamp()}] [WARN] ${message}`);
}

function error(message, err) {
  console.error(`[${getTimestamp()}] [ERROR] ${message}`);

  if (err) {
    console.error(err);
  }
}

module.exports = {
  log,
  warn,
  error,
};