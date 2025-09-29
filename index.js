// index.js
const express = require('express');
const jwt = require('jsonwebtoken');
const session = require('express-session');

const customer_routes = require('./router/auth_users.js').authenticated;
const genl_routes = require('./router/general.js').general;

const app = express();
app.use(express.json());

// Global session middleware
app.use(session({
  secret: "fingerprint_customer",
  resave: true,
  saveUninitialized: true
}));

// Auth middleware for protected routes
app.use("/customer/auth/*", (req, res, next) => {
  if (req.session && req.session.authorization && req.session.authorization.accessToken) {
    const token = req.session.authorization.accessToken;  // use accessToken
    jwt.verify(token, "access_secret", (err, decoded) => { // must match login secret
      if (!err) {
        req.user = decoded; // { username: ... }
        next();
      } else {
        return res.status(403).json({ message: "User not authenticated (invalid token)" });
      }
    });
  } else {
    return res.status(403).json({ message: "User not logged in" });
  }
});


// Routes
app.use("/customer", customer_routes);
app.use("/", genl_routes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
