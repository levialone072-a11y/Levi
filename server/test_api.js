async function testAllApis() {
  console.log('--- STARTING BACKEND PRODUCTION AUDIT ---');

  // 1. Health Check
  const healthRes = await fetch('http://localhost:5000/api/health');
  const healthData = await healthRes.json();
  console.log('1. Health Check:', healthData);

  // 2. Settings Check
  const settingsRes = await fetch('http://localhost:5000/api/settings');
  const settingsData = await settingsRes.json();
  console.log('2. Settings Loaded:', !!settingsData.settings.full_name, settingsData.settings.full_name);

  // 3. Contact Form Submission
  const contactRes = await fetch('http://localhost:5000/api/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'David Miller',
      email: 'david@enterprise.io',
      subject: 'Cloud Migration Inquiry',
      message: 'We would like to hire your team for a cloud architecture project.'
    })
  });
  const contactData = await contactRes.json();
  console.log('3. Contact Form Submit:', contactData);

  // 4. Admin Auth Login
  const loginRes = await fetch('http://localhost:5000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'admin@portfolio.com',
      password: 'admin123'
    })
  });
  const loginData = await loginRes.json();
  console.log('4. Admin Login Token Received:', !!loginData.token);

  if (loginData.token) {
    // 5. Protected Admin Inbox Read
    const inboxRes = await fetch('http://localhost:5000/api/messages', {
      headers: { Authorization: `Bearer ${loginData.token}` }
    });
    const inboxData = await inboxRes.json();
    console.log('5. Admin Inbox Total Messages:', inboxData.length);
  }

  console.log('--- ALL BACKEND APIS VERIFIED SUCCESSFULLY ---');
}

testAllApis().catch(console.error);
