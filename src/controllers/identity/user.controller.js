import bcrypt from "bcrypt";
import { User } from "../../models/identity/user.model.js";
import jwt from "jsonwebtoken";


const createUser = async (data, role) => {
  const hashedPassword = await bcrypt.hash(data.password, 10);

  return await User.create({
    username: data.username,
    email: data.email,
    phone: data.phone,
    password: hashedPassword,
    role,
  });
}

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );
};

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

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email)) {
        return res.status(400).json({ message: "Invalid email format" });
    }

    // Create a new user
    await createUser({ username, email, phone, password }, "customer");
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
    const users = await User.find().select("-password").lean(); // Exclude password from the response
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserById = async (req, res) => {
  try{
    const user = await User.findById(req.params.id).select("-password").lean(); // Exclude password from the response
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { username, email, phone, password } = req.body;
    const user = await User.findById(req.params.id).select("-password").lean();
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if(username && (username.length < 6 || username.length > 20)) {
        return res.status(400).json({ message: "Username must be between 6 and 20 characters long" });
    }
    if(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(email)) {
            return res.status(400).json({ message: "Invalid email format" });
        }
    }
    if(username) user.username = username;
    if(email) user.email = email;
    if(phone) user.phone = phone;
    if(password) {
        if(password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters long" });
        }
        user.password = await bcrypt.hash(password, 10);
    }

    await user.save();
    res.json({ message: "User updated successfully", user: updatedUser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted successfully" });
  }
  catch (error) {
    res.status(500).json({ message: error.message });
  } finally {
    // Clean up resources if needed
  }
};

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid password" });
        }
        const token = generateToken(user);
        res.json({ message: "Login successful", token, 
          user:{
            id: user._id,
            username: user.username,
            email: user.email,
            phone: user.phone,
            role: user.role,
          } 
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    } finally {
        // Clean up resources if needed
    }
};

export const registerAdmin = async (req, res) => {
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
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(email)) {
            return res.status(400).json({ message: "Invalid email format" });
        }
        
        // Create a new admin user
        await createUser({ username, email, phone, password }, "admin");
        res.status(201).json({ message: "Admin registered successfully" });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    } finally {
        // Clean up resources if needed
    }
};

export const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;
        const admin = await User.findOne({ email, role: "admin" });
        if (!admin) {
            return res.status(404).json({ message: "Admin not found" });
        }
        const isPasswordValid = await bcrypt.compare(password, admin.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid password" });
        }
        const token = generateToken(admin);
        res.json({ message: "Admin login successful", token,
          admin:{
            id: admin._id,
            username: admin.username,
            email: admin.email,
            phone: admin.phone,
            role: admin.role,
          } 
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    } finally {
        // Clean up resources if needed
    }
};