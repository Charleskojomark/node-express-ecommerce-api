import bcrypt from 'bcrypt';
import { config } from '../config/index.js';

// export const hashPassword = async (plain) => {
//   return bcrypt.hash(plain, config.bcryptRounds);
// };

// export const comparePassword = async (plain, hashed) => {
//   return bcrypt.compare(plain, hashed);
// };
// import bcrypt from 'bcrypt';
// import { config } from '../config/index.js';

/**
 * Hash a plain text password
 */
// export const hashPassword = async (plainPassword) => {
//   if (!plainPassword) {
//     throw new Error('Password is required');
//   }
//   if (!config.bcryptRounds || typeof config.bcryptRounds !== 'number') {
//     throw new Error('Salt rounds must be a number');
//   }

//   const hashed = await bcrypt.hash(plainPassword, config.bcryptRounds);
//   return hashed;
// };

// /**
//  * Compare plain text password with hashed password
//  */
// export const comparePassword = async (plainPassword, hashedPassword) => {
//   if (!plainPassword || !hashedPassword) {
//     throw new Error('Both passwords are required for comparison');
//   }

//   return bcrypt.compare(plainPassword, hashedPassword);
// };
// import bcrypt from 'bcrypt';
// import { config } from '../config/index.js';

export const hashPassword = async (plainPassword) => {
  if (!plainPassword) throw new Error('Password is required');

  const saltRounds = config.bcryptSaltRounds;
  if (!saltRounds || typeof saltRounds !== 'number' || isNaN(saltRounds)) {
    throw new Error(`Salt rounds must be a number, got: ${saltRounds}`);
  }

  return bcrypt.hash(plainPassword, saltRounds);
};

export const comparePassword = async (plainPassword, hashedPassword) => {
  if (!plainPassword || !hashedPassword) {
    throw new Error('Both passwords are required for comparison');
  }
  return bcrypt.compare(plainPassword, hashedPassword);
};
