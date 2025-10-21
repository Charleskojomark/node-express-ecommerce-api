import { hashPassword, comparePassword } from './utils/bcrypt.js';

const run = async () => {
  try {
    const password = 'secret123';
    const hashed = await hashPassword(password);
    console.log('Hashed password:', hashed);

    const valid = await comparePassword(password, hashed);
    console.log('Password match:', valid);
  } catch (err) {
    console.error('Error:', err.message);
  }
};

run();
