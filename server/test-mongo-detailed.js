require('dotenv').config();
const mongoose = require('mongoose');

const testConnection = async () => {
  console.log('🔧 DETAILED MONGODB CONNECTION TEST');
  console.log('=====================================');
  
  // Show environment details
  console.log('📍 Environment Check:');
  console.log('   NODE_ENV:', process.env.NODE_ENV || 'undefined');
  console.log('   MONGODB_URI exists:', !!process.env.MONGODB_URI);
  
  if (!process.env.MONGODB_URI) {
    console.error('❌ MONGODB_URI is not set in .env file');
    process.exit(1);
  }
  
  // Parse and show connection string parts (hide password)
  const uri = process.env.MONGODB_URI;
  console.log('📍 Connection String Analysis:');
  console.log('   Full URI length:', uri.length);
  console.log('   Contains mongodb+srv:', uri.includes('mongodb+srv://'));
  console.log('   Contains cluster name:', uri.includes('cluster0'));
  console.log('   Contains database name:', uri.includes('/alertlearn'));
  console.log('   Masked URI:', uri.replace(/:([^@]*?)@/, ':***@'));
  
  // Test different connection options
  const connectionOptions = [
    {
      name: 'Default (no options)',
      options: {}
    },
    {
      name: 'With timeout settings',
      options: {
        serverSelectionTimeoutMS: 10000,
        connectTimeoutMS: 10000,
        socketTimeoutMS: 10000,
      }
    },
    {
      name: 'With retry settings',
      options: {
        retryWrites: true,
        retryReads: true,
        maxPoolSize: 5
      }
    }
  ];
  
  for (const config of connectionOptions) {
    console.log(`\n🔄 Testing: ${config.name}`);
    
    try {
      const startTime = Date.now();
      const connection = await mongoose.createConnection(uri, config.options);
      const connectTime = Date.now() - startTime;
      
      console.log(`✅ SUCCESS in ${connectTime}ms`);
      console.log(`   Database: ${connection.name}`);
      console.log(`   Host: ${connection.host}`);
      console.log(`   Ready State: ${connection.readyState}`);
      
      // Test a simple operation
      const admin = connection.db.admin();
      const serverStatus = await admin.serverStatus();
      console.log(`   MongoDB Version: ${serverStatus.version}`);
      console.log(`   Connection ID: ${serverStatus.pid}`);
      
      await connection.close();
      console.log('✅ Connection test completed successfully');
      process.exit(0);
      
    } catch (error) {
      console.log(`❌ FAILED: ${error.message}`);
      
      // Detailed error analysis
      if (error.message.includes('ENOTFOUND')) {
        console.log('💡 DNS Resolution Error - Check internet connection');
      } else if (error.message.includes('authentication failed')) {
        console.log('💡 Authentication Error - Check username/password');
      } else if (error.message.includes('timeout') || error.message.includes('timed out')) {
        console.log('💡 Timeout Error - Check network access rules');
      } else if (error.message.includes('whitelist') || error.message.includes('IP')) {
        console.log('💡 Network Access Error - Check IP whitelist');
      }
      
      console.log('🔍 Full Error Details:', error.name, '|', error.code);
    }
  }
  
  console.log('\n❌ All connection attempts failed');
  process.exit(1);
};

testConnection();
