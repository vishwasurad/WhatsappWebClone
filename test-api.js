// Test API locally
const testAPI = async () => {
  try {
    console.log('Testing API endpoints...');
    
    // Test health endpoint
    const healthResponse = await fetch('http://localhost:5000/health');
    const healthData = await healthResponse.json();
    console.log('✅ Health check:', healthData);
    
    // Test conversations endpoint
    const conversationsResponse = await fetch('http://localhost:5000/api/conversations');
    const conversationsData = await conversationsResponse.json();
    console.log('✅ Conversations:', conversationsData);
    
    if (conversationsData.length > 0) {
      // Test messages endpoint
      const wa_id = conversationsData[0]._id;
      const messagesResponse = await fetch(`http://localhost:5000/api/conversations/${wa_id}/messages`);
      const messagesData = await messagesResponse.json();
      console.log('✅ Messages for', wa_id, ':', messagesData);
    }
    
  } catch (error) {
    console.error('❌ API Error:', error);
  }
};

// Run the test
testAPI();
