// help me create a template for express app with dotenv config
require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
const cors = require("cors");
const { OAuth2Client } = require("google-auth-library");
const client = new OAuth2Client();
const { User } = require("./models");
const jwt = require("jsonwebtoken");

app.use(cors());
app.use(express.json());


app.post("/auth/google", async (req, res) => {
  try {
    const { token } = req.headers;
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    console.log("Google user payload:", payload);

    const [user, created] = await User.findOrCreate({
      where: { email: payload.email },
      defaults: {
        email: payload.email,
        password: "google-login-placeholder",
        profilePicture: payload.picture,
      },
    });
    console.log("User record:", user, "Created:", created);
    const accessToken = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      process.env.JWT_SECRET,
    );

    res.status(200).json({ accessToken });
  } catch (error) {
    console.log(error);
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
