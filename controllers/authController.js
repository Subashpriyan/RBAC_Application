import { Router } from "express";

const routes = Router();

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password)
            return res.status(400).json({ message: 'Missing fields' });

        const user = await User.findOne({ email });
        if (!user)
            return res.status(400).json({ message: 'Invalid username or password' });
        
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch)
            return res.status(400).json({ message: 'Invalid email or password' });
        
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
        res.json({ token, user });
        
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.register = async (req, res) => {
    try{
        const { username, email, password, role, status } = req.body;
        if (!username || !email || !password)
            return res.status(400).json({ message: 'Missing fields' });

        const exists = await User.findOne({ $or: [{ email }, { username }] });

        if (exists) 
            return res.status(400).json({ message: 'User already exists' });

        const hashed = await bcrypt.hash(password, 10);
        const user = await User.create({ username, email, password: hashed, role, status });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
        res.status(201).json({ user: {id: user._id, username: user.username, email: user.email, role: user.role, status: user.status }, token });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};