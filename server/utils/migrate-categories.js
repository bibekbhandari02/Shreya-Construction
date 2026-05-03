/**
 * One-time migration: update old project categories to new valid enum values
 * Run with: node utils/migrate-categories.js
 */
require('dotenv').config();
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
const mongoose = require('mongoose');

const migrations = [
  { old: 'Infrastructure', new: 'Road' },
  { old: 'Commercial',     new: 'Building' },
  { old: 'Industrial',     new: 'Building' },
  { old: 'Residential',    new: 'Building' },
  { old: 'Interior',       new: 'Building' },
];

mongoose.connect(process.env.MONGODB_URI).then(async () => {
  console.log('Connected to MongoDB');
  const col = mongoose.connection.db.collection('projects');

  let total = 0;
  for (const m of migrations) {
    const result = await col.updateMany(
      { category: m.old },
      { $set: { category: m.new } }
    );
    if (result.modifiedCount > 0) {
      console.log(`  Migrated ${result.modifiedCount} docs: "${m.old}" → "${m.new}"`);
      total += result.modifiedCount;
    }
  }

  if (total === 0) {
    console.log('  No old categories found — database is already up to date.');
  } else {
    console.log(`\n✅ Migration complete. ${total} document(s) updated.`);
  }

  process.exit(0);
}).catch((e) => {
  console.error('❌ Migration failed:', e.message);
  process.exit(1);
});
