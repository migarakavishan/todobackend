const authService = require('../services/authService');

const register = async (req, res) => {
    try {
        const user = await authService.register(req.body.username, req.body.password);
        res.json({ message: 'User registered', user });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

const login = async (req, res) => {
    try {
        const { token, user } = await authService.login(req.body.username, req.body.password);
        res.json({ message: 'Login successful', token, user });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

module.exports = { register, login };
