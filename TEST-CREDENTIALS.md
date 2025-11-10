# Test Credentials for Plateforme de Stages

## How to Set Up Test Users

1. **Start your MySQL server** (ensure it's running on localhost:3306)

2. **Run the SQL script** to create test users:
   ```bash
   mysql -u root -p platformestage < test-users.sql
   ```
   Or open MySQL Workbench/phpMyAdmin and execute the `test-users.sql` file.

3. **Ensure your backend is running** on port 8080

4. **Start the frontend** development server:
   ```bash
   cd frontend
   npm run dev
   ```

5. **Access the application** at http://localhost:3000

---

## Test Accounts

### 👨‍💼 Admin Account
- **Email:** `admin@test.com`
- **Password:** `password123`
- **Role:** ADMIN
- **Redirect:** `/admin` dashboard

### 🎓 Student Account (Étudiant)
- **Email:** `etudiant@test.com`
- **Password:** `password123`
- **Role:** ETUDIANT
- **Redirect:** `/etudiant` dashboard

### 🏢 Company Account (Entreprise)
- **Email:** `entreprise@test.com`
- **Password:** `password123`
- **Role:** ENTREPRISE
- **Redirect:** `/entreprise` dashboard

---

## Testing Instructions

1. Open the application at http://localhost:3000
2. You'll be redirected to the login page
3. Use any of the test credentials above
4. You'll be automatically redirected to the appropriate dashboard based on your role
5. Explore all interfaces by logging out and logging in with different accounts

---

## Important Notes

⚠️ **These are test credentials only!** 
- Passwords are stored in plain text (not secure for production)
- For production, implement proper password hashing (BCrypt, etc.)
- These accounts are for development and testing purposes only

---

## Troubleshooting

### Can't connect to database?
- Verify MySQL is running
- Check database name is `platformestage`
- Verify credentials in `src/main/resources/hibernate.cfg.xml`

### Backend not responding?
- Check if Java backend is running on port 8080
- Verify Hibernate configuration
- Check console for errors

### Frontend errors?
- Run `npm install` in the frontend directory
- Check if Vite dev server is running on port 3000
- Verify API proxy configuration in `vite.config.js`
