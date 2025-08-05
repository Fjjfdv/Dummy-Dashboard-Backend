import express from 'express';
import Register from "../models/register.js";
import bcrypt from 'bcrypt';

const router = express.Router();
router.post('/register', async (req, res) => {
    const { name, email, password } = req.body;
    try {
        if (!email || !name || !password) {
            return res.status(401).json({ message: "All the fields are required" });
        }
        const Email = await Register.findOne({ email });
        if (Email) {
            return res.status(409).json({ message: "Email already exists" });
        }
        const hashpassword = await bcrypt.hash(password, 10);
        const newUSer = new Register({
            email,
            name,
            password: hashpassword,
        })
        await newUSer.save();
        res.status(200).json({ message: newUSer, user: { id: newUSer._id, name: newUSer.name, email: newUSer.email } });
    } catch (error) {
        res.status(500).json({ message: "Error" });
    }
});
export default router;