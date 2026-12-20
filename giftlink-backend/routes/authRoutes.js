const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const connectToDatabase = require('../models/db');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

// Middleware that protects routes which require a logged-in user
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ message: 'Invalid token' });
        }
        req.user = user;
        next();
    });
}

// Register a new user
router.post(
    '/register',
    [
        body('email').isEmail().withMessage('A valid email is required'),
        body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    ],
    async (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { name, email, password } = req.body;
        try {
            const db = await connectToDatabase();
            const users = db.collection('users');

            const existingUser = await users.findOne({ email });
            if (existingUser) {
                return res.status(400).json({ message: 'User already exists' });
            }

            const hashedPassword = await bcrypt.hash(password, 10);
            const result = await users.insertOne({ name, email, password: hashedPassword });

            res.status(201).json({ message: 'User registered successfully', userId: result.insertedId });
        } catch (e) {
            next(e);
        }
    }
);

// Log a user in and return a JWT
router.post('/login', async (req, res, next) => {
    const { email, password } = req.body;

    try {
        const db = await connectToDatabase();
        const user = await db.collection('users').findOne({ email });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const token = jwt.sign(
            { id: user._id.toString(), email: user.email, name: user.name },
            JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({ token, name: user.name, email: user.email });
    } catch (e) {
        next(e);
    }
});

// Update the profile of the logged-in user
router.put('/update', authenticateToken, async (req, res, next) => {
    const { name } = req.body;

    try {
        const db = await connectToDatabase();
        await db.collection('users').updateOne(
            { email: req.user.email },
            { $set: { name } }
        );

        res.json({ message: 'User updated successfully', name });
    } catch (e) {
        next(e);
    }
});

module.exports = router;
