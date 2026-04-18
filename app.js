document.addEventListener('DOMContentLoaded', () => {
    // 1. Kiểm tra session khi vừa vào web
    const session = Auth.getSession();
    if (session) {
        UI.showScreen('dashboard-section');
        checkAdminRole(session.user);
        showWelcomeModal();
    }

    // 2. Chuyển Tab Login/Register
    document.querySelectorAll('.tab-link').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('.tab-link').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(`${btn.dataset.tab}-form`).classList.add('active');
        };
    });

    // 3. Xử lý Đăng Ký
    document.getElementById('btn-register').onclick = async () => {
        const user = document.getElementById('r-user').value;
        const pass = document.getElementById('r-pass').value;
        const res = await Auth.register(user, pass);
        if (res.success) {
            UI.showToast(res.msg, "success");
            document.querySelector('[data-tab="login"]').click();
        } else {
            UI.showToast(res.msg);
        }
    };

    // 4. Xử lý Đăng Nhập
    document.getElementById('btn-login').onclick = async () => {
        const user = document.getElementById('l-user').value;
        const pass = document.getElementById('l-pass').value;
        const res = await Auth.login(user, pass);
        if (res.success) {
            UI.showScreen('dashboard-section');
            checkAdminRole(user);
            showWelcomeModal();
        } else {
            UI.showToast(res.msg);
        }
    };

    // 5. Xử lý Dashboard
    document.getElementById('btn-logout').onclick = () => Auth.logout();

    document.getElementById('btn-copy-admin').onclick = () => {
        UI.copyText("@ducanhnbs");
    };

    document.getElementById('btn-start').onclick = () => {
        const tk = document.getElementById('tiktok-user').value;
        const key = document.getElementById('license-key').value;
        if (!tk || !key) return UI.showToast("Vui lòng điền đủ thông tin!");

        // Giả lập check key
        const keys = JSON.parse(localStorage.getItem('cy_keys') || "[]");
        if (keys.includes(key)) {
            UI.showModal("THÀNH CÔNG", `Yêu cầu cho <b>${tk}</b> đang được xử lý...`);
        } else {
            UI.showToast("License Key không hợp lệ!");
        }
    };

    // 6. Admin Panel
    document.getElementById('btn-gen-key').onclick = () => {
        const newKey = `DU-${Math.random().toString(36).substring(2,6).toUpperCase()}-${Math.random().toString(36).substring(2,6).toUpperCase()}-${Math.random().toString(36).substring(2,6).toUpperCase()}`;
        let keys = JSON.parse(localStorage.getItem('cy_keys') || "[]");
        keys.push(newKey);
        localStorage.setItem('cy_keys', JSON.stringify(keys));

        const box = document.getElementById('key-display-box');
        box.classList.remove('hidden');
        document.getElementById('generated-key').innerText = newKey;
        document.getElementById('btn-copy-new-key').onclick = () => UI.copyText(newKey);
    };

    // Hàm phụ
    function checkAdminRole(user) {
        if (user === Auth.admin.username) {
            document.getElementById('admin-panel').classList.remove('hidden');
        }
    }

    function showWelcomeModal() {
        UI.showModal(
            "CHÀO MỪNG", 
            "Lấy key liên hệ TikTok admin: <b>ducanhnbs</b>", 
            true, 
            "@ducanhnbs"
        );
    }
});