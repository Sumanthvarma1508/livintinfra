// Simple test for consultation API
const http = require('http');

const testData = JSON.stringify({
    name: "Test User",
    email: "test@example.com",
    phone: "8074991699",
    location: "Test City",
    budget: "under-50k",
    projectType: "kitchen",
    message: "Test consultation request"
});

const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/consultation',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(testData)
    }
};

console.log('🧪 Testing consultation API endpoint...');
console.log('Sending data:', testData);

const req = http.request(options, (res) => {
    console.log(`Status: ${res.statusCode}`);
    console.log(`Headers:`, res.headers);

    let data = '';
    res.on('data', (chunk) => {
        data += chunk;
    });

    res.on('end', () => {
        console.log('Response:', data);
        if (res.statusCode === 201) {
            console.log('✅ Consultation API test successful!');
        } else {
            console.log('❌ Consultation API test failed');
        }
    });
});

req.on('error', (e) => {
    console.error(`❌ Request failed: ${e.message}`);
});

req.write(testData);
req.end();