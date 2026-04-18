const Auth = {
    // Hash mật khẩu SHA-256
    async hashPassword(password) {
        const encoder = new TextEncoder();
        const data = encoder.encode(password);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    },

    // Tài khoản Admin cố định
    admin: {
        username: "ducanh36",
        password: "ducanhezhaha@" // Trong thực tế sẽ hash, ở đây để so sánh plain-text
    },

    // Đăng ký tài khoản mới
    async register(username, password) {
        if (!username || !password) return { success: false, msg: "Không để trống!" };
        
        let users = JSON.parse(localStorage.getItem('cy_users') || "{}");
        if (users[username] || username === this.admin.username) {
            return { success: false, msg: "Tài khoản đã tồn tại!" };
        }

        users[username] = await this.hashPassword(password);
        localStorage.setItem('cy_users', JSON.stringify(users));
        return { success: true, msg: "Đăng ký thành công!" };
    },

    // Đăng nhập
    async login(username, password) {
        // Kiểm tra Admin
        if (username === this.admin.username && password === this.admin.password) {
            this.setSession(username);
            return { success: true, role: 'admin' };
        }

        // Kiểm tra User thường
        let users = JSON.parse(localStorage.getItem('cy_users') || "{}");
        if (users[username]) {
            const hashedInput = await this.hashPassword(password);
            if (users[username] === hashedInput) {
                this.setSession(username);
                return { success: true, role: 'user' };
            }
        }
        
        return { success: false, msg: "Sai tài khoản hoặc mật khẩu!" };
    },

    setSession(username) {
        localStorage.setItem('cy_session', JSON.stringify({
            user: username,
            loginTime: Date.now()
        }));
    },

    logout() {
        localStorage.removeItem('cy_session');
        location.reload();
    },

    getSession() {
        return JSON.parse(localStorage.getItem('cy_session'));
    }
};