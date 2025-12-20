-- Create Default Admin Account
-- Run this script in your PostgreSQL database to create an admin account
-- Password: admin123 (BCrypt hash)
-- 
-- Usage: psql -U postgres -d hospital_appointments -f create-admin-account.sql
-- Or run in pgAdmin Query Tool

-- Note: This uses BCrypt hash for "admin123"
-- If you're using Spring Security's BCryptPasswordEncoder, this hash will work
-- Otherwise, you may need to generate a new hash using your password encoder

-- Check if admin account already exists
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM user_accounts WHERE username = 'admin') THEN
        -- Insert admin account
        -- Password hash for "admin123" using BCrypt (cost factor 10)
        INSERT INTO user_accounts (username, password_hash, role, doctor_id, patient_id)
        VALUES (
            'admin',
            '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', -- admin123
            'ADMIN',
            NULL,
            NULL
        );
        
        RAISE NOTICE 'Admin account created successfully!';
        RAISE NOTICE 'Username: admin';
        RAISE NOTICE 'Password: admin123';
    ELSE
        RAISE NOTICE 'Admin account already exists!';
    END IF;
END $$;

-- Verify the account was created
SELECT id, username, role, doctor_id, patient_id 
FROM user_accounts 
WHERE username = 'admin';

COMMIT;

