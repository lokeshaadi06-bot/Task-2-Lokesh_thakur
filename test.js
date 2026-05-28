async function testAPI() {
  console.log('--- Testing API Endpoints ---');

  // 1. Create a new item (POST /api/items)
  console.log('\n1. Creating a new item...');
  const postRes = await fetch('http://localhost:5000/api/items', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: 'API Test Item',
      description: 'This item was created by the test script.'
    })
  });
  const postData = await postRes.json();
  console.log('Status:', postRes.status);
  console.log('Response:', postData);

  if (postRes.status !== 200) {
    console.error('Failed to create item.');
    return;
  }

  // 2. Get all items (GET /api/items)
  console.log('\n2. Fetching all items...');
  const getRes = await fetch('http://localhost:5000/api/items');
  const getData = await getRes.json();
  console.log('Status:', getRes.status);
  console.log(`Found ${getData.length} items.`);
  console.log('First item:', getData[0]);
  
  // 3. Get item by ID (GET /api/items/:id)
  console.log('\n3. Fetching specific item by ID...');
  const getIdRes = await fetch(`http://localhost:5000/api/items/${postData._id}`);
  const getIdData = await getIdRes.json();
  console.log('Status:', getIdRes.status);
  console.log('Response:', getIdData);
}

testAPI().catch(console.error);
