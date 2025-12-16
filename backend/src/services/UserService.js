

export async function findOrCreateUser(firebaseUid, email) {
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

export async function getUserProfile(firebaseUid) {
  const result = await db.query(
    'SELECT * FROM users WHERE firebase_uid = $1',
    [firebaseUid]
  );
  if (result.rows.length === 0) {
    throw new Error('User not found');
  }
  
  return result.rows[0];
}

export async function getUserIdByFirebaseUid(clientOrPool, firebaseUid) {
  const { rows } = await clientOrPool.query(
    `SELECT id FROM users WHERE firebase_uid = $1 LIMIT 1`,
    [firebaseUid]
  );
  return rows[0]?.id ?? null;
}
