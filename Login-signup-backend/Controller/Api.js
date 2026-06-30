const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const saltRound = 10;
const secretKey = process.env.JWT_SECRET || "mohit";

let arr = []; // in-memory "database"

const register = (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).send({ msg: "All fields are required" });
  }

  const account = arr.find((item) => item.email === email);
  if (account) {
    return res.send({ msg: "This email already exists" });
  }

  const hashed = bcrypt.hashSync(password, saltRound);
  arr.push({ name, email, password: hashed });

  const token = jwt.sign({ user: email }, secretKey, { expiresIn: "365d" });

  res.send({ msg: "User registered successfully", token, name });
};

const login = async (req, res) => {
  const { email, password } = req.body;

  const account = arr.find((item) => item.email === email);

  if (account) {
    const valid = await bcrypt.compare(password, account.password);
    if (valid) {
      const token = jwt.sign({ user: email }, secretKey, { expiresIn: "365d" });
      return res.send({ msg: "User logged in successfully", token, name: account.name });
    }
    return res.send({ msg: "Password is incorrect" });
  }
  return res.send({ msg: "User is not registered" });
};

const home = (req, res) => {
  res.send({ message: "This is Home page" });
};

const dashboard = (req, res) => {
  res.send({ msg: "Welcome to Dashboard" });
};

module.exports = { login, register, home, dashboard };
