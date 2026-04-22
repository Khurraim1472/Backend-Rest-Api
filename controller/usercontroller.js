import db from "../config/db.js";
export const userlogin = (req, res) => {
  const { email, pass } = req.body;
  const sql = "SELECT * FROM users WHERE email=?";
  db.query(sql, [email], (err, result) => {
    if (err) {
      return res.json({
        status: false,
        message: "Unable to login"
      })
    }
    if (result.length == 0) {
      return res.json({
        status: false,
        message: "user not exist"
      })
    }
    const user = result[0];
    if (user.password != pass) {
      return res.json({
        status: false,
        message: "Invalid username/email"
      })

    }
    res.json({
      status: true,
      message: "login succesfully!",
      user: user
    })

  })

}

export const registerUser = (req, res) => {
  const { firstName, lastName, username, email, password, phonenumber, postalCode } = req.body;
  const sql = "INSERT INTO users (firstName, lastName, username, email, password, phonenumber, postalCode) VALUES (?, ?, ?, ?, ?, ?, ?)";

  db.query(sql, [firstName, lastName, username, email, password, phonenumber, postalCode], (err, result) => {
    if (err) {
      return res.json({
        status: false,
        message: "Unable to register user",
        error: err
      });
    }
    res.json({
      status: true,
      message: "User registered successfully!"
    });
  });
}