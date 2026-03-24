 import Log from "../models/Log.js";
import axios from "axios";
import { exec } from "child_process";
import util from "util";

// Convert exec to return a promise
const execPromise = util.promisify(exec);

export const checkAndLogStatus = async (url) => {
  try {
    await axios.get(url);
    return { status: "Online" };
  } catch (error) {
    const newLog = new Log({
      event: "DOWNTIME_DETECTED",
      status: "failure",
      message: `Service at ${url} is unreachable.`,
    });
    await newLog.save();
    return { status: "Offline" };
  }
};

export const checkWebsiteStatus = async (url) => {
  try {
    const start = Date.now();
    await axios.get(url, { timeout: 5000 });
    const latency = Date.now() - start;
    return { status: "Online", latency: `${latency}ms` };
  } catch (error) {
    await checkAndLogStatus(url);
    return { status: "Offline", latency: "N/A" };
  }
};

export const getDockerStats = async () => {
  try {
    const { stdout } = await execPromise('docker ps --format "{{.Names}}|{{.Status}}"');
    return stdout.split('\\n')
      .filter(line => line.trim() !== '')
      .map(line => {
        const [name, status] = line.split('|');
        return { name: name.trim(), status: status.trim() };
      });
  } catch (error) {
    // Docker not available - dummy data
    return [
      { name: 'nginx-proxy', status: 'Up 2 hours' },
      { name: 'mongodb-production', status: 'Up 5 days' },
      { name: 'redis-cache', status: 'Exited (1) 10 mins ago' }
    ];
  }
};

