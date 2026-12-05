// Test Supabase Connection
require('dotenv').config({ path: './server/.env' });
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

console.log('Testing Supabase connection...');
console.log('URL:', supabaseUrl);
console.log('Key:', supabaseKey ? `${supabaseKey.substring(0, 20)}...` : 'NOT SET');

if (!supabaseUrl || !supabaseKey) {
    console.error('❌ Missing Supabase credentials in .env file');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function testConnection() {
    try {
        // Test basic connection
        console.log('\n🔍 Testing connection...');

        // Try to fetch from a system table that should always exist
        const { data, error } = await supabase
            .from('information_schema.tables')
            .select('table_name')
            .limit(1);

        if (error) {
            console.error('❌ Connection failed:', error.message);
            return false;
        }

        console.log('✅ Connection successful!');

        // Check if our tables exist
        console.log('\n🔍 Checking for LIVINTINFRA tables...');

        const tables = ['consultations', 'contacts', 'projects', 'testimonials', 'blog_posts'];

        for (const tableName of tables) {
            try {
                const { data, error } = await supabase
                    .from(tableName)
                    .select('*')
                    .limit(1);

                if (error) {
                    console.log(`❌ Table '${tableName}' not found or not accessible`);
                } else {
                    console.log(`✅ Table '${tableName}' exists and accessible`);
                }
            } catch (err) {
                console.log(`❌ Table '${tableName}' not found`);
            }
        }

        return true;
    } catch (error) {
        console.error('❌ Test failed:', error.message);
        return false;
    }
}

testConnection().then((success) => {
    if (success) {
        console.log('\n🎉 Supabase connection test completed!');
    } else {
        console.log('\n💡 Next steps:');
        console.log('1. Verify your Supabase credentials in server/.env');
        console.log('2. Run the database schema in Supabase SQL Editor');
        console.log('3. Check Row Level Security policies');
    }
});