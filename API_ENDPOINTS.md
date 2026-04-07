# API Documentation - V_OFFICIAL_BANK Staff Management System

Base URL: `http://localhost:5000/api`

---

## 🔐 Authentication Endpoints

### 1. User Login
```http
POST /auth/login
Content-Type: application/json

{
    "email": "admin@vbank.com",
    "password": "password123"
}

Response (200 OK):
{
    "success": true,
    "message": "Login successful",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
        "id": 1,
        "email": "admin@vbank.com",
        "name": "Admin User",
        "role": "admin"
    }
}
```

### 2. User Logout
```http
POST /auth/logout
Authorization: Bearer {token}

Response (200 OK):
{
    "success": true,
    "message": "Logout successful"
}
```

### 3. Register New User
```http
POST /auth/register
Content-Type: application/json

{
    "email": "newuser@vbank.com",
    "password": "password123",
    "name": "New User",
    "role": "user"
}

Response (201 Created):
{
    "success": true,
    "message": "User registered successfully",
    "userId": 10
}
```

### 4. Refresh Token
```http
POST /auth/refresh-token
Content-Type: application/json

{
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}

Response (200 OK):
{
    "success": true,
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

## 👥 Staff Management Endpoints

### 1. Get All Staff (Paginated)
```http
GET /staff?page=1&limit=10&sort=name&order=asc&search=john
Authorization: Bearer {token}

Response (200 OK):
{
    "success": true,
    "data": [
        {
            "id": 1,
            "name": "John Doe",
            "email": "john@vbank.com",
            "phone": "+1-555-0001",
            "position": "Manager",
            "department": "HR",
            "status": "active",
            "joinDate": "2023-01-15",
            "salary": 85000
        },
        ...
    ],
    "pagination": {
        "total": 45,
        "page": 1,
        "limit": 10,
        "totalPages": 5
    }
}
```

### 2. Get Single Staff Member
```http
GET /staff/1
Authorization: Bearer {token}

Response (200 OK):
{
    "success": true,
    "data": {
        "id": 1,
        "name": "John Doe",
        "email": "john@vbank.com",
        "phone": "+1-555-0001",
        "position": "Manager",
        "departmentId": 1,
        "status": "active",
        "joinDate": "2023-01-15",
        "salary": 85000,
        "managerId": null,
        "notes": "Senior manager",
        "createdAt": "2023-01-15T10:00:00Z",
        "updatedAt": "2024-02-07T10:00:00Z"
    }
}
```

### 3. Create New Staff Member
```http
POST /staff
Content-Type: application/json
Authorization: Bearer {token}

{
    "name": "Jane Smith",
    "email": "jane@vbank.com",
    "phone": "+1-555-0002",
    "position": "Developer",
    "departmentId": 2,
    "status": "active",
    "joinDate": "2024-02-01",
    "salary": 75000,
    "managerId": 1,
    "notes": "Senior developer"
}

Response (201 Created):
{
    "success": true,
    "message": "Staff member created successfully",
    "data": {
        "id": 51,
        "name": "Jane Smith",
        "email": "jane@vbank.com",
        ...
    }
}
```

### 4. Update Staff Member
```http
PUT /staff/1
Content-Type: application/json
Authorization: Bearer {token}

{
    "position": "Senior Manager",
    "salary": 95000,
    "status": "active"
}

Response (200 OK):
{
    "success": true,
    "message": "Staff member updated successfully",
    "data": { ... }
}
```

### 5. Delete Staff Member
```http
DELETE /staff/1
Authorization: Bearer {token}

Response (200 OK):
{
    "success": true,
    "message": "Staff member deleted successfully"
}
```

### 6. Search Staff
```http
GET /staff/search?query=john&type=name
Authorization: Bearer {token}

Response (200 OK):
{
    "success": true,
    "results": [
        {
            "id": 1,
            "name": "John Doe",
            "email": "john@vbank.com",
            "position": "Manager",
            "department": "HR"
        },
        ...
    ]
}
```

### 7. Export Staff to CSV
```http
GET /staff/export/csv
Authorization: Bearer {token}

Response (200 OK):
[CSV File Content]
```

### 8. Export Staff to PDF
```http
GET /staff/export/pdf
Authorization: Bearer {token}

Response (200 OK):
[PDF File Content]
```

---

## 🏢 Department Endpoints

### 1. Get All Departments
```http
GET /departments
Authorization: Bearer {token}

Response (200 OK):
{
    "success": true,
    "data": [
        {
            "id": 1,
            "name": "HR",
            "description": "Human Resources",
            "managerId": 1,
            "budget": 500000,
            "employeeCount": 5,
            "status": "active"
        },
        ...
    ]
}
```

### 2. Get Single Department
```http
GET /departments/1
Authorization: Bearer {token}

Response (200 OK):
{
    "success": true,
    "data": {
        "id": 1,
        "name": "HR",
        "description": "Human Resources",
        "managerId": 1,
        "budget": 500000,
        "employeeCount": 5,
        "status": "active",
        "staff": [
            { "id": 1, "name": "John Doe", "position": "Manager" },
            ...
        ]
    }
}
```

### 3. Create Department
```http
POST /departments
Content-Type: application/json
Authorization: Bearer {token}

{
    "name": "Research & Development",
    "description": "R&D Department",
    "managerId": 5,
    "budget": 1000000
}

Response (201 Created):
{
    "success": true,
    "message": "Department created successfully",
    "data": { ... }
}
```

### 4. Update Department
```http
PUT /departments/1
Content-Type: application/json
Authorization: Bearer {token}

{
    "budget": 600000,
    "status": "active"
}

Response (200 OK):
{
    "success": true,
    "message": "Department updated successfully"
}
```

### 5. Delete Department
```http
DELETE /departments/1
Authorization: Bearer {token}

Response (200 OK):
{
    "success": true,
    "message": "Department deleted successfully"
}
```

---

## 🎛️ Admin Endpoints

### 1. Get Dashboard Statistics
```http
GET /admin/dashboard
Authorization: Bearer {token}

Response (200 OK):
{
    "success": true,
    "data": {
        "totalStaff": 45,
        "activeStaff": 42,
        "inactiveStaff": 3,
        "totalDepartments": 6,
        "averageSalary": 72500,
        "newStaffThisMonth": 3,
        "departmentStats": [
            { "name": "HR", "count": 5 },
            { "name": "IT", "count": 12 },
            ...
        ]
    }
}
```

### 2. Get Activity Log
```http
GET /admin/activity-log?page=1&limit=20&days=7
Authorization: Bearer {token}

Response (200 OK):
{
    "success": true,
    "data": [
        {
            "id": 1,
            "userId": 1,
            "userName": "Admin User",
            "action": "created_staff",
            "tableName": "staff",
            "recordId": 45,
            "oldValue": null,
            "newValue": { "name": "Jane Smith", "email": "jane@vbank.com" },
            "timestamp": "2024-02-07T10:30:00Z"
        },
        ...
    ]
}
```

### 3. Get All Users
```http
GET /admin/users
Authorization: Bearer {token}

Response (200 OK):
{
    "success": true,
    "data": [
        {
            "id": 1,
            "email": "admin@vbank.com",
            "name": "Admin User",
            "role": "admin",
            "status": "active",
            "createdAt": "2023-01-01T00:00:00Z",
            "lastLogin": "2024-02-07T10:00:00Z"
        },
        ...
    ]
}
```

### 4. Create New User
```http
POST /admin/users
Content-Type: application/json
Authorization: Bearer {token}

{
    "email": "newadmin@vbank.com",
    "password": "password123",
    "name": "New Admin",
    "role": "admin"
}

Response (201 Created):
{
    "success": true,
    "message": "User created successfully",
    "userId": 10
}
```

### 5. Update User
```http
PUT /admin/users/1
Content-Type: application/json
Authorization: Bearer {token}

{
    "role": "admin",
    "status": "active"
}

Response (200 OK):
{
    "success": true,
    "message": "User updated successfully"
}
```

### 6. Delete User
```http
DELETE /admin/users/1
Authorization: Bearer {token}

Response (200 OK):
{
    "success": true,
    "message": "User deleted successfully"
}
```

---

## 📊 Report Endpoints

### 1. Staff Summary Report
```http
GET /reports/staff-summary?startDate=2024-01-01&endDate=2024-02-07
Authorization: Bearer {token}

Response (200 OK):
{
    "success": true,
    "data": {
        "totalNewHires": 3,
        "totalTerminations": 1,
        "averageTenure": "2.3 years",
        "genderDistribution": {
            "male": 28,
            "female": 17
        },
        "positionBreakdown": {
            "manager": 8,
            "developer": 12,
            "analyst": 10,
            ...
        }
    }
}
```

### 2. Department Report
```http
GET /reports/department?departmentId=1&metrics=salary,headcount,budget
Authorization: Bearer {token}

Response (200 OK):
{
    "success": true,
    "data": {
        "departmentName": "HR",
        "headcount": 5,
        "budget": 500000,
        "spent": 425000,
        "budgetUtilization": "85%",
        "averageSalary": 85000,
        "turnoverRate": "0%"
    }
}
```

### 3. Activity Report
```http
GET /reports/activity?startDate=2024-02-01&endDate=2024-02-07&action=created_staff
Authorization: Bearer {token}

Response (200 OK):
{
    "success": true,
    "data": [
        {
            "date": "2024-02-05",
            "action": "created_staff",
            "count": 2,
            "performedBy": "Admin User"
        },
        ...
    ]
}
```

---

## ❌ Error Responses

### Authentication Error (401)
```json
{
    "success": false,
    "message": "Unauthorized",
    "error": "Invalid or missing token"
}
```

### Validation Error (422)
```json
{
    "success": false,
    "message": "Validation error",
    "errors": {
        "email": "Email is required",
        "name": "Name is required"
    }
}
```

### Not Found Error (404)
```json
{
    "success": false,
    "message": "Staff member not found",
    "statusCode": 404
}
```

### Server Error (500)
```json
{
    "success": false,
    "message": "Internal server error",
    "error": "Database connection failed"
}
```

---

## 🔑 Request Headers

All authenticated endpoints require:
```
Authorization: Bearer {jwt_token}
Content-Type: application/json
```

---

## 📋 Query Parameters

### Pagination
- `page`: Page number (default: 1)
- `limit`: Records per page (default: 10, max: 100)

### Sorting
- `sort`: Field to sort by (default: id)
- `order`: Sort order - "asc" or "desc" (default: asc)

### Filtering
- `search`: Search query
- `status`: Filter by status (active, inactive)
- `department`: Filter by department
- `startDate`: Filter by start date (YYYY-MM-DD)
- `endDate`: Filter by end date (YYYY-MM-DD)

---

## 🔄 Response Format

All responses follow this format:
```json
{
    "success": true/false,
    "message": "Description",
    "data": {},
    "pagination": {},
    "errors": {}
}
```

---

## 🛡️ Rate Limiting

- Limit: 1000 requests per hour
- Headers returned:
  - `X-RateLimit-Limit`: 1000
  - `X-RateLimit-Remaining`: 999
  - `X-RateLimit-Reset`: timestamp

---

## 📝 Status Codes

- `200 OK`: Request successful
- `201 Created`: Resource created
- `400 Bad Request`: Invalid input
- `401 Unauthorized`: Authentication failed
- `403 Forbidden`: Permission denied
- `404 Not Found`: Resource not found
- `422 Unprocessable Entity`: Validation error
- `500 Internal Server Error`: Server error

---

## 🧪 Example Usage (JavaScript)

```javascript
// Login
const loginResponse = await fetch('http://localhost:5000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        email: 'admin@vbank.com',
        password: 'password123'
    })
});
const { token } = await loginResponse.json();

// Get All Staff
const staffResponse = await fetch('http://localhost:5000/api/staff?page=1&limit=10', {
    headers: { 'Authorization': `Bearer ${token}` }
});
const staffData = await staffResponse.json();

// Create Staff
const createResponse = await fetch('http://localhost:5000/api/staff', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({
        name: 'Jane Smith',
        email: 'jane@vbank.com',
        position: 'Developer',
        departmentId: 2,
        joinDate: '2024-02-07'
    })
});
```

---

**Version**: 1.0.0  
**Last Updated**: February 7, 2026
