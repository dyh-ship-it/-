// 留言板功能
const sendBtn = document.getElementById('send-btn');
const messageInput = document.getElementById('message-input');
const messageList = document.getElementById('message-list');

sendBtn.addEventListener('click', function() {
    const messageText = messageInput.value.trim();
    if (messageText === '') {
        alert('请输入留言内容！');
        return;
    }
    // 创建留言项
    const messageItem = document.createElement('div');
    messageItem.className = 'message-item';
    messageItem.innerHTML = `
        <p><strong>游客</strong> <span style="color: #999; font-size: 12px;">${new Date().toLocaleString()}</span></p >
        <p>${messageText}</p >
    `;
    // 添加到留言列表
    messageList.appendChild(messageItem);
    // 清空输入框
    messageInput.value = '';
});

// 监听回车键发送留言
messageInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendBtn.click();
    }
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        window.scrollTo({
            top: targetElement.offsetTop - 70,
            behavior: 'smooth'
        });
    });
});