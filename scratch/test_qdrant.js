const QDRANT_URL = 'https://96302302-01e2-4738-99c5-da2953b4cc8b.sa-east-1-0.aws.cloud.qdrant.io';
const QDRANT_API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhY2Nlc3MiOiJtIiwic3ViamVjdCI6ImFwaS1rZXk6ZGY2MjM2YWEtMWY3ZC00NzI5LWFlZjEtMjljMTk1MWJhYWViIn0.dAaTvjQwWG-9MQJ1ztfAbkngqmZr1h3e84tjmTX8Z9Q';

async function test() {
  try {
    const res = await fetch(`${QDRANT_URL}/collections`, {
      headers: { 'api-key': QDRANT_API_KEY }
    });
    const data = await res.json();
    console.log('Status:', res.status);
    console.log('Data:', JSON.stringify(data, null, 2));
  } catch (err) {
    console.error('Fetch Error:', err);
  }
}

test();
