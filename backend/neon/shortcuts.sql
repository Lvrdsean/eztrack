-- Create Table 
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  username VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(200) NOT NULL,
  profile_picture VARCHAR(255)
);

-- Verify Table Structure
\d users;

-- Fetch Data 
SELECT * FROM users LIMIT 5;

-- Rename Columns 
ALTER TABLE users RENAME COLUMN name TO first_name;
ALTER TABLE users ADD COLUMN last_name VARCHAR(100);

-- Add Missing Columns 
ALTER TABLE users
ADD COLUMN username VARCHAR(100) UNIQUE,
ADD COLUMN password VARCHAR(200) NOT NULL DEFAULT 'defaultpass',
ADD COLUMN profile_picture VARCHAR(255);

-- Change Data Types (if necessary)
ALTER TABLE users
ALTER COLUMN username TYPE VARCHAR(100);

-- Add Constraints
ALTER TABLE users
ADD CONSTRAINT users_username_unique UNIQUE (username);


