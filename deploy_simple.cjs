// Save this as deploy_simple.cjs and run: node deploy_simple.cjs
const { spawn } = require('child_process');
const req = {
  jsonrpc: '2.0',
  id: 1,
  method: 'tools/call',
  params: {
    name: 'hosting_deployStaticWebsite',
    arguments: {
      domain: 'redirect.aokibrandlab.com',
      archivePath: require('path').resolve('./deploy.zip'),
      removeArchive: true
    }
  }
};
const p = spawn('npx', ['-y', 'hostinger-api-mcp'], {
  shell: true,
  stdio: ['pipe', 'pipe', 'inherit'],
  env: { ...process.env, APITOKEN: 'k0NUO3eq4FTHlwMT4RrccoEL7ywSO3xrNIhyYZA652437460' }
});
p.stdin.write(JSON.stringify(req) + '\n');
setTimeout(() => process.exit(0), 60000); // 1 minute timeout
