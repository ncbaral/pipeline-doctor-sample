/* global process, console */

const token = process.env.DEMO_API_TOKEN;

if (!token) {
  console.error("DEMO_API_TOKEN is not set");
  process.exit(1);
}

console.log("Smoke test passed");
