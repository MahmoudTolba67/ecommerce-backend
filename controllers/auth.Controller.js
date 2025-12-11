const User = require('../models/user')
const jwt = require('jsonwebtoken')

const signToken = (user)=>{
   return jwt.sign(
       { id: user._id, role: user.role, name: user.name },
       process.env.secretKey,
       { expiresIn: process.env.jwtExpiresIn }
   );
}
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "Email or password is incorrect" });
        }

        const isCorrect = await user.comparePassword(password);
        if (!isCorrect) {
            return res.status(401).json({ message: " Email or password is incorrect" });
        }

        const token = signToken(user);
        res.status(200).json({ message: "Login successful", data:token });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

