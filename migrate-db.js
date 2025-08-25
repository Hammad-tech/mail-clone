// Simple migration script to add missing columns
const fetch = require('node-fetch');

async function runMigration() {
  try {
    console.log('Running database migration...');
    
    const response = await fetch('http://localhost:5000/api/migrate/subscribers-add-fields', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    const result = await response.text();
    console.log('Migration response:', result);
    console.log('Status:', response.status);
    
    if (response.ok) {
      console.log('✅ Migration completed successfully!');
    } else {
      console.log('❌ Migration failed:', result);
    }
  } catch (error) {
    console.error('❌ Error running migration:', error.message);
  }
}

runMigration();
