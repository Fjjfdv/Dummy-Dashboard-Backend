import express from "express";
import Register from "../models/register.js";
import bcrypt from 'bcrypt';
const router2 = express.Router()

router2.post('/login', async (req, res) => {
    const { email, password } = req.body
    try {
        const user = await Register.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "Email doesn't exists" });
        }
        const Password = await bcrypt.compare(password, user.password);
        if (!Password) {
            return res.status(401).json({ message: "Password doen't match" });
        }
        res.status(200).json({
            message: "Successfully Login", user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        });

    } catch (error) {
        res.status(500).json({ message: "Error" });
    }
})
export default router2;
