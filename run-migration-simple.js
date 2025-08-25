const http = require('http');

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/migrate/subscribers-add-fields',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  }
};

console.log('Calling migration endpoint...');

const req = http.request(options, (res) => {
  console.log(`Status: ${res.statusCode}`);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('Response:', data);
    if (res.statusCode === 200) {
      console.log('✅ Migration completed successfully!');
    } else {
      console.log('❌ Migration failed');
    }
  });
});

req.on('error', (e) => {
  console.error(`❌ Error: ${e.message}`);
});

req.end();
