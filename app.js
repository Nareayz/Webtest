const { createApp, ref, reactive, computed } = Vue;
const { ElMessage, ElMessageBox } = ElementPlus;

// Vue 3 App
const app = createApp({
    template: `
        <div class="app-container">
            <!-- Navigation -->
            <header class="app-header">
                <div class="header-content">
                    <h1 class="app-logo">
                        <i class="fas fa-university"></i> V_OFFICIAL_BANK
                    </h1>
                    <div class="user-menu">
                        <span class="user-name">{{ currentUser.name }}</span>
                        <el-dropdown @command="handleCommand">
                            <span class="user-avatar">
                                <i class="fas fa-user-circle"></i>
                            </span>
                            <template #dropdown>
                                <el-dropdown-menu>
                                    <el-dropdown-item command="profile">Profile</el-dropdown-item>
                                    <el-dropdown-item command="settings">Settings</el-dropdown-item>
                                    <el-dropdown-item divided command="logout">Logout</el-dropdown-item>
                                </el-dropdown-menu>
                            </template>
                        </el-dropdown>
                    </div>
                </div>
            </header>

            <div class="app-body">
                <!-- Sidebar Menu -->
                <aside class="app-sidebar">
                    <el-menu 
                        :default-active="activeMenu"
                        @select="handleMenuSelect"
                        class="sidebar-menu">
                        
                        <!-- Admin Section -->
                        <template v-if="isAdmin">
                            <el-menu-item index="dashboard">
                                <i class="fas fa-chart-line"></i>
                                <span>Dashboard</span>
                            </el-menu-item>
                            
                            <el-sub-menu index="users">
                                <template #title>
                                    <i class="fas fa-users-cog"></i>
                                    <span>Staff Management</span>
                                </template>
                                <el-menu-item index="staff-list">View All Staff</el-menu-item>
                                <el-menu-item index="add-staff">Add New Staff</el-menu-item>
                                <el-menu-item index="departments">Departments</el-menu-item>
                            </el-sub-menu>

                            <el-sub-menu index="admin">
                                <template #title>
                                    <i class="fas fa-cogs"></i>
                                    <span>Administration</span>
                                </template>
                                <el-menu-item index="user-roles">User Roles</el-menu-item>
                                <el-menu-item index="activity-log">Activity Log</el-menu-item>
                                <el-menu-item index="system-settings">System Settings</el-menu-item>
                            </el-sub-menu>
                        </template>

                        <!-- User Section -->
                        <template v-else>
                            <el-menu-item index="dashboard">
                                <i class="fas fa-home"></i>
                                <span>My Dashboard</span>
                            </el-menu-item>
                            <el-menu-item index="my-profile">
                                <i class="fas fa-user"></i>
                                <span>My Profile</span>
                            </el-menu-item>
                            <el-menu-item index="my-documents">
                                <i class="fas fa-file-alt"></i>
                                <span>My Documents</span>
                            </el-menu-item>
                        </template>

                        <el-menu-item index="help">
                            <i class="fas fa-question-circle"></i>
                            <span>Help</span>
                        </el-menu-item>
                    </el-menu>
                </aside>

                <!-- Main Content -->
                <main class="app-main">
                    <!-- Dashboard View -->
                    <div v-if="activeMenu === 'dashboard'" class="content-section">
                        <dashboard 
                            :is-admin="isAdmin"
                            :staff-count="staffList.length"
                            :total-departments="departments.length">
                        </dashboard>
                    </div>

                    <!-- Staff List View (Admin) -->
                    <div v-if="activeMenu === 'staff-list'" class="content-section">
                        <staff-list 
                            :staff-data="staffList"
                            @edit="handleEditStaff"
                            @delete="handleDeleteStaff">
                        </staff-list>
                    </div>

                    <!-- Add Staff View (Admin) -->
                    <div v-if="activeMenu === 'add-staff'" class="content-section">
                        <add-staff 
                            @save="handleAddStaff"
                            :departments="departments">
                        </add-staff>
                    </div>

                    <!-- My Profile View -->
                    <div v-if="activeMenu === 'my-profile'" class="content-section">
                        <my-profile :user="currentUser"></my-profile>
                    </div>

                    <!-- Default Content -->
                    <div v-if="!['dashboard', 'staff-list', 'add-staff', 'my-profile'].includes(activeMenu)" class="content-section">
                        <el-card>
                            <template #header>
                                <div class="card-header">
                                    <span>{{ activeMenu }}</span>
                                </div>
                            </template>
                            <p>Content for {{ activeMenu }} section coming soon...</p>
                        </el-card>
                    </div>
                </main>
            </div>

            <!-- Footer -->
            <footer class="app-footer">
                <p>&copy; 2026 V_OFFICIAL_BANK. All rights reserved.</p>
                <p>Version 1.0 | <a href="#help">Help & Support</a> | <a href="#privacy">Privacy Policy</a></p>
            </footer>
        </div>
    `,
    
    setup() {
        const activeMenu = ref('dashboard');
        
        // Load user from localStorage
        const userData = JSON.parse(localStorage.getItem('user') || '{}');
        
        // Simulated user roles
        const currentUser = reactive({
            name: userData.name || 'Admin User',
            role: userData.role || 'admin', // 'admin' or 'user'
            email: userData.email || 'admin@vbank.com'
        });

        // Simulated Staff Data
        const staffList = reactive([
            { id: 1, name: 'John Doe', email: 'john@vbank.com', department: 'HR', position: 'Manager', status: 'Active', joinDate: '2023-01-15' },
            { id: 2, name: 'Jane Smith', email: 'jane@vbank.com', department: 'IT', position: 'Developer', status: 'Active', joinDate: '2023-02-20' },
            { id: 3, name: 'Mike Johnson', email: 'mike@vbank.com', department: 'Finance', position: 'Analyst', status: 'Active', joinDate: '2023-03-10' },
            { id: 4, name: 'Sarah Williams', email: 'sarah@vbank.com', department: 'Marketing', position: 'Coordinator', status: 'Inactive', joinDate: '2023-04-05' },
            { id: 5, name: 'Tom Brown', email: 'tom@vbank.com', department: 'IT', position: 'Senior Developer', status: 'Active', joinDate: '2023-05-12' },
        ]);

        // Departments
        const departments = reactive(['HR', 'IT', 'Finance', 'Marketing', 'Operations', 'Legal']);

        const isAdmin = computed(() => currentUser.role === 'admin');

        const handleMenuSelect = (index) => {
            activeMenu.value = index;
        };

        const handleCommand = (command) => {
            if (command === 'logout') {
                ElMessageBox.confirm('Are you sure to logout?', 'Warning', {
                    confirmButtonText: 'Yes',
                    cancelButtonText: 'No',
                    type: 'warning',
                })
                .then(() => {
                    localStorage.removeItem('user');
                    ElMessage.success('Logout successful');
                    // Redirect to login page with relative path
                    window.location.href = './login.html';
                })
                .catch(() => {});
            } else if (command === 'profile') {
                activeMenu.value = 'my-profile';
            }
        };

        const handleAddStaff = (staffData) => {
            const newId = Math.max(...staffList.map(s => s.id)) + 1;
            staffList.push({ id: newId, ...staffData });
            ElMessage.success('Staff added successfully');
            activeMenu.value = 'staff-list';
        };

        const handleEditStaff = (staffId) => {
            const staff = staffList.find(s => s.id === staffId);
            if (staff) {
                // Navigate to edit view (can be implemented)
                ElMessage.info('Edit staff: ' + staff.name);
            }
        };

        const handleDeleteStaff = (staffId) => {
            ElMessageBox.confirm('Delete this staff member?', 'Warning', {
                confirmButtonText: 'Yes',
                cancelButtonText: 'No',
                type: 'warning',
            })
            .then(() => {
                const index = staffList.findIndex(s => s.id === staffId);
                if (index > -1) {
                    staffList.splice(index, 1);
                    ElMessage.success('Staff deleted successfully');
                }
            })
            .catch(() => {});
        };

        return {
            activeMenu,
            currentUser,
            staffList,
            departments,
            isAdmin,
            handleMenuSelect,
            handleCommand,
            handleAddStaff,
            handleEditStaff,
            handleDeleteStaff
        };
    }
});

// Dashboard Component
app.component('dashboard', {
    props: ['isAdmin', 'staffCount', 'totalDepartments'],
    template: `
        <div>
            <h2>Dashboard</h2>
            <el-row :gutter="20">
                <el-col :xs="24" :sm="12" :md="6">
                    <el-card shadow="hover" class="statistics-card">
                        <div class="stat-item">
                            <i class="el-icon-user-solid stat-icon"></i>
                            <div class="stat-content">
                                <p class="stat-label">Total Staff</p>
                                <p class="stat-value">{{ staffCount }}</p>
                            </div>
                        </div>
                    </el-card>
                </el-col>
                <el-col :xs="24" :sm="12" :md="6">
                    <el-card shadow="hover" class="statistics-card">
                        <div class="stat-item">
                            <i class="el-icon-office-building stat-icon"></i>
                            <div class="stat-content">
                                <p class="stat-label">Departments</p>
                                <p class="stat-value">{{ totalDepartments }}</p>
                            </div>
                        </div>
                    </el-card>
                </el-col>
                <el-col :xs="24" :sm="12" :md="6">
                    <el-card shadow="hover" class="statistics-card">
                        <div class="stat-item">
                            <i class="el-icon-circle-check stat-icon"></i>
                            <div class="stat-content">
                                <p class="stat-label">Active Staff</p>
                                <p class="stat-value">5</p>
                            </div>
                        </div>
                    </el-card>
                </el-col>
                <el-col :xs="24" :sm="12" :md="6">
                    <el-card shadow="hover" class="statistics-card">
                        <div class="stat-item">
                            <i class="el-icon-warning stat-icon"></i>
                            <div class="stat-content">
                                <p class="stat-label">Inactive Staff</p>
                                <p class="stat-value">1</p>
                            </div>
                        </div>
                    </el-card>
                </el-col>
            </el-row>
            
            <el-row :gutter="25" style="margin-top: 40px;">
                <el-col :xs="24" :md="12">
                    <el-card class="statistics-card">
                        <template #header>
                            <div class="card-header">
                                <i class="fas fa-chart-bar" style="color: #2a5298; margin-right: 10px;"></i>
                                Department Overview
                            </div>
                        </template>
                        <div style="text-align: center; padding: 40px 20px; color: #999;">
                            <i class="fas fa-chart-pie" style="font-size: 45px; margin-bottom: 15px; color: #ddd;"></i>
                            <p style="font-size: 14px;">Analytics and distribution charts will display here</p>
                        </div>
                    </el-card>
                </el-col>
                <el-col :xs="24" :md="12">
                    <el-card class="statistics-card">
                        <template #header>
                            <div class="card-header">
                                <i class="fas fa-tasks" style="color: #2a5298; margin-right: 10px;"></i>
                                Quick Actions
                            </div>
                        </template>
                        <div style="padding: 10px;">
                            <el-button type="primary" style="width: 100%; margin-bottom: 12px; height: 40px;">
                                <i class="fas fa-plus" style="margin-right: 8px;"></i> Add New Staff
                            </el-button>
                            <el-button style="width: 100%; margin-bottom: 12px; height: 40px;">
                                <i class="fas fa-download" style="margin-right: 8px;"></i> Export List
                            </el-button>
                            <el-button style="width: 100%; height: 40px;">
                                <i class="fas fa-cog" style="margin-right: 8px;"></i> Settings
                            </el-button>
                        </div>
                    </el-card>
                </el-col>
            </el-row>
        </div>
    `
});

// Staff List Component
app.component('staff-list', {
    props: ['staffData'],
    emits: ['edit', 'delete'],
    template: `
        <div>
            <div class="section-header">
                <h2><i class="fas fa-users" style="margin-right: 10px; color: #2a5298;"></i>Staff Management</h2>
                <div class="search-box">
                    <el-input 
                        v-model="searchQuery" 
                        placeholder="Search by name, email or department..."
                        prefix-icon="el-icon-search"
                        clearable>
                    </el-input>
                </div>
            </div>

            <el-table 
                :data="filteredStaff"
                stripe
                style="width: 100%"
                :default-sort="{ prop: 'name', order: 'ascending' }">
                
                <el-table-column prop="id" label="ID" width="80"></el-table-column>
                <el-table-column prop="name" label="Name" sortable></el-table-column>
                <el-table-column prop="email" label="Email" width="200"></el-table-column>
                <el-table-column prop="department" label="Department" width="150"></el-table-column>
                <el-table-column prop="position" label="Position" width="150"></el-table-column>
                <el-table-column prop="status" label="Status" width="100">
                    <template #default="{ row }">
                        <el-tag :type="row.status === 'Active' ? 'success' : 'danger'">
                            {{ row.status }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column prop="joinDate" label="Join Date" width="150"></el-table-column>
                
                <el-table-column label="Action" width="200">
                    <template #default="{ row }">
                        <el-button size="small" type="primary" @click="$emit('edit', row.id)">Edit</el-button>
                        <el-button size="small" type="danger" @click="$emit('delete', row.id)">Delete</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </div>
    `,
    setup() {
        const searchQuery = ref('');
        const filteredStaff = computed(() => {
            return null; // Will be set via props
        });
        return { searchQuery, filteredStaff };
    },
    computed: {
        filteredStaff() {
            if (!this.searchQuery) return this.staffData;
            return this.staffData.filter(staff => 
                staff.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                staff.email.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                staff.department.toLowerCase().includes(this.searchQuery.toLowerCase())
            );
        }
    }
});

// Add Staff Component
app.component('add-staff', {
    props: ['departments'],
    emits: ['save'],
    template: `
        <div>
            <h2>Add New Staff</h2>
            <el-form :model="formData" label-width="120px">
                <el-form-item label="Full Name">
                    <el-input v-model="formData.name" placeholder="Enter full name"></el-input>
                </el-form-item>
                
                <el-form-item label="Email">
                    <el-input v-model="formData.email" type="email" placeholder="Enter email"></el-input>
                </el-form-item>
                
                <el-form-item label="Department">
                    <el-select v-model="formData.department" placeholder="Select department">
                        <el-option 
                            v-for="dept in departments" 
                            :key="dept" 
                            :label="dept" 
                            :value="dept">
                        </el-option>
                    </el-select>
                </el-form-item>
                
                <el-form-item label="Position">
                    <el-input v-model="formData.position" placeholder="Enter position"></el-input>
                </el-form-item>
                
                <el-form-item label="Status">
                    <el-select v-model="formData.status" placeholder="Select status">
                        <el-option label="Active" value="Active"></el-option>
                        <el-option label="Inactive" value="Inactive"></el-option>
                    </el-select>
                </el-form-item>
                
                <el-form-item label="Join Date">
                    <el-date-picker 
                        v-model="formData.joinDate" 
                        type="date" 
                        placeholder="Pick a date">
                    </el-date-picker>
                </el-form-item>
                
                <el-form-item>
                    <el-button type="primary" @click="submitForm">Add Staff</el-button>
                    <el-button @click="resetForm">Reset</el-button>
                </el-form-item>
            </el-form>
        </div>
    `,
    data() {
        return {
            formData: {
                name: '',
                email: '',
                department: '',
                position: '',
                status: 'Active',
                joinDate: ''
            }
        };
    },
    methods: {
        submitForm() {
            this.$emit('save', this.formData);
            this.resetForm();
        },
        resetForm() {
            this.formData = {
                name: '',
                email: '',
                department: '',
                position: '',
                status: 'Active',
                joinDate: ''
            };
        }
    }
});

// My Profile Component
app.component('my-profile', {
    props: ['user'],
    template: `
        <div>
            <h2>My Profile</h2>
            <el-card>
                <el-row :gutter="20">
                    <el-col :xs="24" :md="8">
                        <div class="profile-avatar">
                            <div class="avatar-box">
                                <i class="el-icon-user-solid"></i>
                            </div>
                            <h3>{{ user.name }}</h3>
                            <p>{{ user.role }}</p>
                        </div>
                    </el-col>
                    <el-col :xs="24" :md="16">
                        <div class="profile-info">
                            <el-form label-width="100px">
                                <el-form-item label="Name">
                                    <span>{{ user.name }}</span>
                                </el-form-item>
                                <el-form-item label="Email">
                                    <span>{{ user.email }}</span>
                                </el-form-item>
                                <el-form-item label="Role">
                                    <span style="text-transform: uppercase;">{{ user.role }}</span>
                                </el-form-item>
                                <el-form-item>
                                    <el-button type="primary">Edit Profile</el-button>
                                    <el-button>Change Password</el-button>
                                </el-form-item>
                            </el-form>
                        </div>
                    </el-col>
                </el-row>
            </el-card>
        </div>
    `
});

// Mount the app
app.mount('#app');
