const UI = {
    // Chuyển đổi màn hình
    showScreen(screenId) {
        document.querySelectorAll('.container').forEach(c => c.classList.add('hidden'));
        document.getElementById(screenId).classList.remove('hidden');
    },

    // Toast Notification
    showToast(message, type = 'error') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type === 'success' ? 'success' : ''}`;
        toast.innerText = message;
        container.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    },

    // Custom Modal
    showModal(title, content, showCopy = false, copyText = '') {
        document.getElementById('modal-title').innerText = title;
        document.getElementById('modal-content').innerHTML = content;
        const copyBtn = document.getElementById('modal-btn-copy');
        
        if (showCopy) {
            copyBtn.classList.remove('hidden');
            copyBtn.onclick = () => this.copyText(copyText);
        } else {
            copyBtn.classList.add('hidden');
        }

        document.getElementById('modal-overlay').classList.remove('hidden');
    },

    closeModal() {
        document.getElementById('modal-overlay').classList.add('hidden');
    },

    // Copy Text
    async copyText(text) {
        try {
            await navigator.clipboard.writeText(text);
            this.showToast("Đã copy thành công!", "success");
        } catch (err) {
            this.showToast("Lỗi khi copy!");
        }
    }
};

// Gắn sự kiện đóng modal
document.getElementById('modal-btn-close').onclick = () => UI.closeModal();