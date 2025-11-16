CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  firebase_uid VARCHAR(128) UNIQUE,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  email VARCHAR(254) UNIQUE NOT NULL,
  password VARCHAR(200),
  profile_picture VARCHAR(255),
  phone_number VARCHAR(20),
  position VARCHAR(100),
  role VARCHAR(50) DEFAULT 'user',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE resumes (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  resume_name VARCHAR(150),
  resume_link TEXT
);

CREATE TABLE credentials (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  company_credentials VARCHAR(150),
  username_credentials VARCHAR(150),
  password_credentials VARCHAR(150),
  login_link TEXT
);

CREATE TABLE application_detail (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  job_title VARCHAR(150),
  date_added TIMESTAMP DEFAULT CURRENT_TIMESTAMP, -- 👈 new column placed right after job_title
  company_name VARCHAR(150),
  location VARCHAR(150),
  salary VARCHAR(100),
  qualifications TEXT,
  responsibilities TEXT,
  job_type VARCHAR(50),
  work_model VARCHAR(50),
  benefits TEXT,
  tracker_status VARCHAR(50),
  highlight_area TEXT[],
  job_link TEXT,
  archived BOOLEAN DEFAULT FALSE
);

CREATE TABLE dashboard (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  personalize_tags TEXT[]
);

