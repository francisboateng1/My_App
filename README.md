# My App – Full-Stack Authentication with React & Node.js

A full-stack **React** + **Node.js** authentication application with **dark-mode login and signup pages**, **MongoDB integration**, and password hashing using **bcrypt**. Built with **Vite** for the frontend and **Express** for the backend.

---

## Features

- Dark-mode login and signup pages  
- User registration and login functionality  
- Password hashing using bcrypt for security  
- MongoDB database integration via Mongoose  
- Automatic login after signup  
- Frontend state management with React and localStorage  
- Simple session persistence  
- Easy to extend for JWT authentication and dashboards  

---

## Tech Stack

- **Frontend:** React, Vite, CSS  
- **Backend:** Node.js, Express  
- **Database:** MongoDB, Mongoose  
- **Authentication:** bcrypt for password hashing  
- **API Communication:** Fetch API with CORS enabled  

---

## Project Structure
<pre> ``` my-app/
├── backend/
│ ├── server.js # Express backend server
│ ├── package.json
│ └── node_modules/
├── frontend/
│ ├── src/
│ │ ├── App.jsx
│ │ ├── Login.jsx
│ │ ├── Signup.jsx
│ │ └── Login.css
│ ├── package.json
│ └── node_modules/
├── .gitignore
└── README.md ```</pre>  


---

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/your-username/my-app.git
cd my-app

2. Setup Backend
cd backend
npm install
Start backend server
npm run dev

The backend server will run at: http://localhost:5000

3. Setup Frontend
cd frontend
npm install
Start frontend server
npm run dev

The frontend will run at http://localhost:5173 (Vite default port)

Usage

Open the frontend in your browser.

Switch between Login and Sign Up tabs.

Sign up a new user — after signup, the user is automatically logged in.

Log out to return to the login page.

Log in with existing credentials to access the dashboard.

Screenshots / Demo

Here’s a Screenshoot showcasing the login/signup functionality and flow:

![Login Page](assets/login page.png)
![Login init Page](assets/login initiated.png)
![Login Page](assets/login successful.png)
![Signup Page](assets/signup flow.png)
![MongoDB Page](assets/mongoDB.png)
![PostMan checking](POSTMAN.png)



API Endpoints
Signup

POST /signup

Body (JSON):

{
  "name": "John Doe",
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}

Response (Success):

{
  "message": "User created successfully"
}
Login

POST /login

Body (JSON):

{
  "email": "john@example.com",
  "password": "password123"
}

Response (Success):

{
  "message": "Login successful"
}
Contributing

Fork the repository.

Create a new branch (git checkout -b feature/YourFeature).

Make your changes and commit (git commit -m 'Add some feature').

Push to the branch (git push origin feature/YourFeature).

Create a Pull Request.



License

This project is licensed under the MIT License - see the LICENSE
 file for details.

Happy coding! 🚀


---

### Changes Made:
1. Added a **License section** to the README with a reference to the **MIT License**.
2. Changed the link in the **License section** to point to the **LICENSE** file (which is automatically created when you add an MIT License to your repository).

### Next Steps:
1. If you haven't added the **LICENSE** file yet, GitHub will automatically create it for you once you choose the MIT license.
2. After adding the **README.md** file with the updated content, **commit** and **push** the changes to GitHub:
   - Stage the changes:
     ```bash
     git add README.md
     ```
   - Commit:
     ```bash
     git commit -m "Updated README to include MIT license"
     ```
   - Push:
     ```bash
     git push origin main
     ```

Let me know if you need more help! 😊
