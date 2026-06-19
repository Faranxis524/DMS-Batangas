const bcrypt = require('bcryptjs');
const { db } = require('./db');

const DEFAULT_USERS = [
  // Add admin user for testing
  { username: 'admin', password: 'admin123', role: 'MC', section: null },
  { username: 'RFU4A-BATS-MC', password: 'password', role: 'MC', section: null },
  { username: 'PMSG Lazatin - INVES', password: 'password', role: 'SECTION', section: 'INVES' },
  { username: 'PEMS Moe - OPN', password: 'password', role: 'SECTION', section: 'OPN' },
  { username: 'PMSG Santos - INTEL', password: 'password', role: 'SECTION', section: 'INTEL' },
  { username: 'PSMS Pedernal - ADM', password: 'password', role: 'SECTION', section: 'ADM' },
  { username: 'PLTCOL Brex - OPN/PCR', password: 'password', role: 'SECTION', section: 'OPN/PCR' },
];

async function seedUsers() {
  console.log('Seeding users...');
  
  for (const user of DEFAULT_USERS) {
    try {
      const existing = await db.getUserByUsername(user.username);
      if (!existing) {
        const hashedPassword = await bcrypt.hash(user.password, 10);
        await db.createUser({
          username: user.username,
          password: hashedPassword,
          role: user.role,
          section: user.section,
        });
        console.log(`Created user: ${user.username}`);
      } else {
        console.log(`- User already exists: ${user.username}`);
      }
    } catch (error) {
      console.error(`Failed to create user ${user.username}:`, error.message);
    }
  }
  
  console.log('User seeding complete!');
}

module.exports = { seedUsers };
