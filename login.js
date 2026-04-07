const { createApp, ref } = Vue;
const { ElMessage } = ElementPlus;

const app = createApp({
    template: `
        <div class="login-container">
            <div class="login-wrapper">
                <div class="login-card">
                    <div class="login-header">
                        <h1>
                            <i class="el-icon-bank"></i> V_OFFICIAL_BANK
                        </h1>
                        <p>Staff Management System</p>
                    </div>

                    <el-form 
                        :model="loginForm" 
                        @submit.prevent="handleLogin"
                        class="login-form">
                        
                        <div class="role-selector">
                            <el-radio-group v-model="loginForm.role">
                                <el-radio label="admin">Admin</el-radio>
                                <el-radio label="user">User</el-radio>
                            </el-radio-group>
                        </div>

                        <el-form-item>
                            <el-input 
                                v-model="loginForm.email" 
                                placeholder="Email or Username"
                                prefix-icon="el-icon-user"
                                clearable>
                            </el-input>
                        </el-form-item>

                        <el-form-item>
                            <el-input 
                                v-model="loginForm.password" 
                                type="password"
                                placeholder="Password"
                                prefix-icon="el-icon-lock"
                                clearable
                                show-password>
                            </el-input>
                        </el-form-item>

                        <el-form-item>
                            <el-checkbox v-model="loginForm.remember">
                                Remember me
                            </el-checkbox>
                            <el-link href="#forgot-password">Forgot password?</el-link>
                        </el-form-item>

                        <el-form-item>
                            <el-button 
                                type="primary" 
                                native-type="submit"
                                class="login-btn">
                                Login
                            </el-button>
                        </el-form-item>

                        <div class="demo-credentials">
                            <p><strong>Demo Credentials:</strong></p>
                            <p><strong>Admin:</strong> admin@vbank.com / password123</p>
                            <p><strong>User:</strong> user@vbank.com / password123</p>
                        </div>
                    </el-form>
                </div>

                <div class="login-footer">
                    <p>&copy; 2026 V_OFFICIAL_BANK. All rights reserved.</p>
                </div>
            </div>

            <div class="login-background">
                <div class="bg-shape bg-shape-1"></div>
                <div class="bg-shape bg-shape-2"></div>
                <div class="bg-shape bg-shape-3"></div>
            </div>
        </div>
    `,
    
    setup() {
        const loginForm = ref({
            email: '',
            password: '',
            role: 'admin',
            remember: false
        });

        // Demo credentials
        const validCredentials = {
            admin: { email: 'admin@vbank.com', password: 'password123' },
            user: { email: 'user@vbank.com', password: 'password123' }
        };

        const handleLogin = () => {
            if (!loginForm.value.email || !loginForm.value.password) {
                ElMessage.error('Please enter email and password');
                return;
            }

            const credentials = validCredentials[loginForm.value.role];
            
            if (loginForm.value.email === credentials.email && 
                loginForm.value.password === credentials.password) {
                
                // Store user info in localStorage
                localStorage.setItem('user', JSON.stringify({
                    email: loginForm.value.email,
                    role: loginForm.value.role,
                    name: loginForm.value.role === 'admin' ? 'Admin User' : 'Regular User',
                    loggedIn: true
                }));

                ElMessage.success(`Welcome ${loginForm.value.role === 'admin' ? 'Admin' : 'User'}!`);
                
                // Redirect to main app - use relative path
                setTimeout(() => {
                    window.location.href = './index.html';
                }, 500);
            } else {
                ElMessage.error('Invalid email or password');
            }
        };

        return {
            loginForm,
            handleLogin
        };
    }
});

app.mount('#app');
