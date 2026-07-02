import http from 'http';

const fetchAlerts = () => {
  return new Promise((resolve, reject) => {
    http.get('http://localhost:4000/api/alerts', (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        if (res.statusCode === 200) {
          resolve(JSON.parse(data));
        } else {
          reject(`Status: ${res.statusCode}`);
        }
      });
    }).on('error', reject);
  });
};

const fetchDonors = () => {
  return new Promise((resolve, reject) => {
    http.get('http://localhost:4000/api/rankings/donors', (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        if (res.statusCode === 200) {
          resolve(JSON.parse(data));
        } else {
          reject(`Status: ${res.statusCode}`);
        }
      });
    }).on('error', reject);
  });
};

async function runTests() {
  console.log('Testing API Endpoints...');
  try {
    const alerts = await fetchAlerts();
    console.log(`✅ Fetched ${alerts.length} alerts successfully.`);
    
    const donors = await fetchDonors();
    console.log(`✅ Fetched ${donors.length} top donors successfully.`);
    if (donors.length > 0) {
      console.log(`   Top Donor: ${donors[0].name} - $${donors[0].totalDonated}`);
    }
  } catch (error) {
    console.error('❌ API Test Failed:', error);
  }
}

runTests();
