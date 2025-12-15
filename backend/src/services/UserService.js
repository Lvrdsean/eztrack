

async function findOrCreateUser(firebaseUid, email) {
  // Check if user exists in the database
  const result = await db.query(
    'SELECT * FROM users WHERE firebase_uid = $1',
    [firebaseUid]
  );
  if (result.rows.length > 0) {
    return result.rows[0];  // user already exists
  }
  // If not found, create a new user record
  const insertResult = await db.query(
    `INSERT INTO users (firebase_uid, email) 
     VALUES ($1, $2) 
     RETURNING *`,
    [firebaseUid, email]
  );
  return insertResult.rows[0];  // return the newly inserted user row
}

async function getUserProfile(firebaseUid) {
  const result = await db.query(
    'SELECT * FROM users WHERE firebase_uid = $1',
    [firebaseUid]
  );
  if (result.rows.length === 0) {
    throw new Error('User not found');
  }
  
  return result.rows[0];
}


module.exports = { findOrCreateUser, getUserProfile };
