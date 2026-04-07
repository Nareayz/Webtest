// BACKEND EXAMPLE - Node.js + Express Server
// File: backend/server.js
// This is a basic implementation to get you started

const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const app = express();

// ============ MIDDLEWARE ============
app.use(express.json());
app.use(cors({
    origin: 'http://localhost:3000', // Frontend URL
    credentials: true
}));

// ============ DATABASE CONNECTION (Example - Use Actual DB) ============
// For MySQL, use: const mysql = require('mysql2/promise');
// For PostgreSQL, use: const { Pool } = require('pg');
// For MongoDB, use: const mongoose = require('mongoose');

const database = {
    users: [
        {
            id: 1,
            email: 'admin@vbank.com',
            password_hash: bcrypt.hashSync('password123', 10),
            name: 'Admin User',
            role: 'admin',
            status: 'active'
        },
        {
            id: 2,
            email: 'user@vbank.com',
            password_hash: bcrypt.hashSync('password123', 10),
            name: 'Regular User',
            role: 'user',
            status: 'active'
        }
    ],
    staff: [
        { id: 1, name: 'John Doe', email: 'john@vbank.com', department: 'HR', position: 'Manager', status: 'active', joinDate: '2023-01-15' },
        { id: 2, name: 'Jane Smith', email: 'jane@vbank.com', department: 'IT', position: 'Developer', status: 'active', joinDate: '2023-02-20' },
    ],
    departments: [
        { id: 1, name: 'HR', description: 'Human Resources' },
        { id: 2, name: 'IT', description: 'Information Technology' },
    ]
};

// ============ AUTHENTICATION MIDDLEWARE ============
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Unauthorized - No token provided'
        });
    }

    jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret_key', (err, user) => {
        if (err) {
            return res.status(403).json({
                success: false,
                message: 'Unauthorized - Invalid token'
            });
        }
        req.user = user;
        next();
    });
};

// ============ AUTHENTICATION ROUTES ============

// Login
app.post('/api/auth/login', (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required'
            });
        }

        const user = database.users.find(u => u.email === email);

        if (!user || !bcrypt.compareSync(password, user.password_hash)) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET || 'your_jwt_secret_key',
            { expiresIn: '24h' }
        );

        res.json({
            success: true,
            message: 'Login successful',
            token: token,
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
});

// Logout (just client-side token deletion)
app.post('/api/auth/logout', authenticateToken, (req, res) => {
    res.json({
        success: true,
        message: 'Logout successful'
    });
});

// ============ STAFF ROUTES ============

// Get all staff
app.get('/api/staff', authenticateToken, (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search || '';

        let filtered = database.staff;

        // Search filter
        if (search) {
            filtered = filtered.filter(s =>
                s.name.toLowerCase().includes(search.toLowerCase()) ||
                s.email.toLowerCase().includes(search.toLowerCase())
            );
        }

        // Pagination
        const total = filtered.length;
        const start = (page - 1) * limit;
        const data = filtered.slice(start, start + limit);

        res.json({
            success: true,
            data: data,
            pagination: {
                total: total,
                page: page,
                limit: limit,
                totalPages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching staff',
            error: error.message
        });
    }
});

// Get single staff
app.get('/api/staff/:id', authenticateToken, (req, res) => {
    try {
        const staff = database.staff.find(s => s.id === parseInt(req.params.id));

        if (!staff) {
            return res.status(404).json({
                success: false,
                message: 'Staff not found'
            });
        }

        res.json({
            success: true,
            data: staff
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching staff',
            error: error.message
        });
    }
});

// Create staff
app.post('/api/staff', authenticateToken, (req, res) => {
    try {
        // Check authorization
        if (req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Only admins can create staff'
            });
        }

        const { name, email, department, position, status, joinDate } = req.body;

        // Validation
        if (!name || !email || !department || !position) {
            return res.status(422).json({
                success: false,
                message: 'Validation error',
                errors: {
                    name: !name ? 'Name is required' : '',
                    email: !email ? 'Email is required' : '',
                    department: !department ? 'Department is required' : '',
                    position: !position ? 'Position is required' : ''
                }
            });
        }

        const newId = Math.max(...database.staff.map(s => s.id)) + 1;
        const newStaff = {
            id: newId,
            name,
            email,
            department,
            position,
            status: status || 'active',
            joinDate: joinDate || new Date().toISOString().split('T')[0]
        };

        database.staff.push(newStaff);

        res.status(201).json({
            success: true,
            message: 'Staff created successfully',
            data: newStaff
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error creating staff',
            error: error.message
        });
    }
});

// Update staff
app.put('/api/staff/:id', authenticateToken, (req, res) => {
    try {
        if (req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Only admins can update staff'
            });
        }

        const staff = database.staff.find(s => s.id === parseInt(req.params.id));

        if (!staff) {
            return res.status(404).json({
                success: false,
                message: 'Staff not found'
            });
        }

        // Update fields
        Object.assign(staff, req.body);

        res.json({
            success: true,
            message: 'Staff updated successfully',
            data: staff
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating staff',
            error: error.message
        });
    }
});

// Delete staff
app.delete('/api/staff/:id', authenticateToken, (req, res) => {
    try {
        if (req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Only admins can delete staff'
            });
        }

        const index = database.staff.findIndex(s => s.id === parseInt(req.params.id));

        if (index === -1) {
            return res.status(404).json({
                success: false,
                message: 'Staff not found'
            });
        }

        database.staff.splice(index, 1);

        res.json({
            success: true,
            message: 'Staff deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting staff',
            error: error.message
        });
    }
});

// ============ DEPARTMENT ROUTES ============

app.get('/api/departments', authenticateToken, (req, res) => {
    res.json({
        success: true,
        data: database.departments
    });
});

app.post('/api/departments', authenticateToken, (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({
            success: false,
            message: 'Only admins can create departments'
        });
    }

    const { name, description } = req.body;
    const newId = Math.max(...database.departments.map(d => d.id), 0) + 1;
    
    const newDept = { id: newId, name, description };
    database.departments.push(newDept);

    res.status(201).json({
        success: true,
        message: 'Department created successfully',
        data: newDept
    });
});

// ============ ADMIN ROUTES ============

app.get('/api/admin/dashboard', authenticateToken, (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({
            success: false,
            message: 'Admin access required'
        });
    }

    const totalStaff = database.staff.length;
    const activeStaff = database.staff.filter(s => s.status === 'active').length;

    res.json({
        success: true,
        data: {
            totalStaff: totalStaff,
            activeStaff: activeStaff,
            inactiveStaff: totalStaff - activeStaff,
            totalDepartments: database.departments.length,
            newStaffThisMonth: 0
        }
    });
});

// ============ ERROR HANDLING ============

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found'
    });
});

// ============ START SERVER ============

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`API Base URL: http://localhost:${PORT}/api`);
});

// ============ IMPORTANT NOTES ============
/*
1. This is a DEMONSTRATION server using in-memory data
2. Replace database object with actual database connection
3. To use this server:
   - npm install express cors jsonwebtoken bcryptjs dotenv
   - Create .env file with JWT_SECRET and PORT
   - Run: node server.js

4. Database Setup (MySQL Example):
   - Create tables as per DATABASE_SCHEMA.md
   - Use mysql2 package for connection
   - Implement proper error handling

5. Production Checklist:
   - Add input validation/sanitization
   - Implement rate limiting
   - Add request logging
   - Set up error tracking (Sentry)
   - Configure HTTPS
   - Add database migrations
   - Implement caching (Redis)
   - Add API documentation (Swagger)
   - Set up monitoring & alerts

6. Security:
   - Never commit .env file
   - Use environment variables for secrets
   - Implement CORS properly
   - Add request size limits
   - Validate all inputs
   - Use parameterized queries
   - Implement proper authentication
*/
