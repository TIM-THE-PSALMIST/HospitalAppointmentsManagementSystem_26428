# Setting Up Authentication

Since your backend doesn't have authentication endpoints implemented yet, here are your options:

## Option 1: Use Temporary Frontend Login (Current Setup)

The frontend now allows login without backend authentication using default credentials:

- **Email:** `admin@hospital.com`
- **Password:** `admin123`
- **Role:** Admin

This works because your `SecurityConfig` currently permits all requests (`permitAll()`).

## Option 2: Create Admin Account in Database

If you want to prepare for future backend authentication, run the SQL script:

```bash
psql -U postgres -d hospital_appointments -f create-admin-account.sql
```

Or in pgAdmin:
1. Connect to your database
2. Open Query Tool
3. Copy and paste the contents of `create-admin-account.sql`
4. Execute

This creates an admin account with:
- **Username:** `admin`
- **Password:** `admin123` (BCrypt hash)
- **Role:** `ADMIN`

## Option 3: Implement Backend Authentication

To implement proper authentication, you'll need to:

1. **Create AuthController** (`AuthController.java`):
   ```java
   @RestController
   @RequestMapping("/api/auth")
   public class AuthController {
       // POST /api/auth/login
       // POST /api/auth/register
   }
   ```

2. **Create AuthService** to handle:
   - User registration
   - Password hashing (BCrypt)
   - JWT token generation
   - User validation

3. **Update SecurityConfig** to:
   - Protect endpoints (except `/api/auth/**`)
   - Add JWT filter
   - Require authentication for protected routes

4. **Update frontend** to use real authentication endpoints

## Current Status

✅ Frontend supports temporary login  
✅ Database schema ready for user accounts  
⏳ Backend auth endpoints not yet implemented  
⏳ JWT/Security configuration pending  

## Quick Start

For now, just use:
- Email: `admin@hospital.com`
- Password: `admin123`

This will let you access the dashboard and all features immediately!

