const { createClient } = require('@supabase/supabase-js');
const bcrypt = require('bcrypt');
const dotenv = require('dotenv');

dotenv.config({ path: __dirname + '/../.env' });

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

async function test() {
  const hash = await bcrypt.hash('admin2025', 10);
  console.log('New hash for admin2025:', hash);
  const { data, error } = await supabase.from('admins').update({ password_hash: hash }).eq('username', 'admin');
  console.log('Error:', error);
  console.log('Updated');
}
test();
