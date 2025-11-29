const { exec } = require('child_process');

// Run Cypress open
exec('npx cypress open', (error, stdout, stderr) => {
  if (error) {
    console.error(`exec error: ${error}`);
    return;
  }
  if (stderr) {
    console.error(`stderr: ${stderr}`);
    return;
  }
  
  console.log(`stdout: ${stdout}`);

  // After Cypress tests complete, exit the process (close the browser)
  process.exit(0);
});
