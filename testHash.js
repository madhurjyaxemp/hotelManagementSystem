import bcrypt from "bcryptjs";
import User from "./models/User.js";

const h1 = await bcrypt.hash("secret", 10);
const h2 = await bcrypt.hash("secret", 10);

console.log("Hash 1-> ", h1);
console.log("Hash 2-> ", h2);
console.log("Same hash ->", h1 === h2);

const user = new User({password: h1});

console.log("Right password: ", await user.comparePassword("secret"));