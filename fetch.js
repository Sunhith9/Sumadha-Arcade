/* eslint-disable */
const http = require('http');
const fs = require('fs');

http.get('http://localhost:3000/', (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    fs.writeFileSync('home.html', data);
    console.log('Successfully saved home.html, status code:', res.statusCode);
  });
}).on('error', (err) => {
  console.error('Error fetching page:', err.message);
});
