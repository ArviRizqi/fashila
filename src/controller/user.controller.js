import bcrypt from "bcrypt";
import { User } from "../models/user.model";

export const registerUser = async (req, res) => {
  try {
    const { username, email, phone, password } = req.body;
    // Check if the user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    
    // Create a new user instance
    if(!username || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }


    // Validate user input
    if(password.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters long" });
    }
    if(username.length < 6 || username.length > 20) {
        return res.status(400).json({ message: "Username must be between 6 and 20 characters long" });
    }
    if(!email.includes("@")) {
        return res.status(400).json({ message: "Invalid email format" });
    }

    // Hash the password before saving
    const hasehdPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
        username,
        email,
        phone,
        password: hasehdPassword,
        role: "customer",
    });

    // Create a new user
    await newUser.save();
    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  } finally {
    // Clean up resources if needed
  }
};

// Controller functions for user operations
export const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
