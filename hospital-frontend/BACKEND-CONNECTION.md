# Backend Connection Guide

## ✅ What's Been Added

1. **Departments Management Page** - Full CRUD operations
2. **Backend Error Handling** - Better error messages
3. **Network Error Detection** - Shows helpful messages when backend is offline

## 🔧 Testing Backend Connection

### Step 1: Start Your Backend Server

Make sure your Spring Boot backend is running:

```bash
cd hospitalappointmentssystem
mvn spring-boot:run
```

The backend should start on `http://localhost:8080`

### Step 2: Verify Backend is Running

Open your browser and visit:
```
http://localhost:8080/api/departments
```

You should see a JSON response (even if it's empty `[]`).

### Step 3: Test Frontend Connection

1. Start your frontend:
   ```bash
   cd hospital-frontend
   npm run dev
   ```

2. Login with:
   - Email: `admin@hospital.com`
   - Password: `admin123`

3. Navigate to **Departments** in the sidebar (Admin only)

4. Try creating a department:
   - Click "Add Department"
   - Enter name: `Cardiology`
   - Enter description: `Heart and cardiovascular diseases`
   - Click "Create"

## 🐛 Troubleshooting

### Error: "Cannot connect to backend"

**Possible causes:**
1. Backend server is not running
   - **Solution**: Start Spring Boot server with `mvn spring-boot:run`

2. Backend is running on different port
   - **Solution**: Update `API_URL` in `src/services/hospitalApi.js`

3. CORS issues
   - **Solution**: Check `SecurityConfig.java` allows `http://localhost:5173`

4. Database connection issues
   - **Solution**: Check `application.properties` database configuration

### Error: "Network Error"

This means the frontend cannot reach the backend. Check:
- Is Spring Boot running? (Check terminal)
- Is it on port 8080? (Check console output)
- Is firewall blocking the connection?

### Error: "Failed to fetch departments"

Check browser console (F12) for detailed error messages.

## 📝 API Endpoints Used

The Departments page uses these endpoints:

- `GET /api/departments` - List all departments
- `POST /api/departments` - Create new department
- `PUT /api/departments/{id}` - Update department
- `DELETE /api/departments/{id}` - Delete department

## 🎯 Quick Test

1. **Create a Department:**
   ```
   POST http://localhost:8080/api/departments
   Content-Type: application/json
   
   {
     "name": "Cardiology",
     "description": "Heart and cardiovascular diseases"
   }
   ```

2. **List Departments:**
   ```
   GET http://localhost:8080/api/departments
   ```

## ✅ Success Indicators

When everything works:
- ✅ Departments page loads without errors
- ✅ You can see existing departments (if any)
- ✅ "Add Department" button opens modal
- ✅ Creating a department shows success message
- ✅ New department appears in the list
- ✅ Edit and Delete buttons work

## 🔍 Debugging Tips

1. **Check Browser Console (F12)**
   - Look for network errors
   - Check API request/response

2. **Check Backend Logs**
   - Look for incoming requests
   - Check for errors

3. **Test API Directly**
   - Use Postman or curl
   - Verify endpoints work independently

4. **Check CORS Headers**
   - Backend should allow `http://localhost:5173`
   - Check `SecurityConfig.java`

## 📞 Need Help?

If backend connection still doesn't work:
1. Share the exact error message from browser console
2. Share backend logs
3. Verify backend is accessible at `http://localhost:8080/api/departments`

