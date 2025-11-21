// 页面加载时显示已保存留言
window.onload = function() {
    const savedMessages = JSON.parse(localStorage.getItem("messages")) || [];
    const list = document.getElementById("message-list");
    savedMessages.forEach(msg => {
        addMessageToDOM(msg.text, msg.time);
    });
}

// 添加新留言
function addMessage() {
    const input = document.getElementById("message-input");
    const text = input.value.trim();
    if (text === "") return;

    const now = new Date();
    const time = now.toLocaleString(); // 获取时间字符串

    addMessageToDOM(text, time);

    // 保存到 localStorage
    const savedMessages = JSON.parse(localStorage.getItem("messages")) || [];
    savedMessages.push({text, time});
    localStorage.setItem("messages", JSON.stringify(savedMessages));

    input.value = "";
}

// 将留言添加到网页 DOM
function addMessageToDOM(text, time) {
    const list = document.getElementById("message-list");
    const msg = document.createElement("p");
    msg.textContent = `[${time}] ${text}`;

    // 添加删除按钮
    const delBtn = document.createElement("button");
    delBtn.textContent = "删除";
    delBtn.className = "delete-btn";
    delBtn.onclick = function() {
        list.removeChild(msg);
        removeMessageFromStorage(text, time);
    };

    msg.appendChild(delBtn);
    list.appendChild(msg);
}

// 删除留言同时更新 localStorage
function removeMessageFromStorage(text, time) {
    const savedMessages = JSON.parse(localStorage.getItem("messages")) || [];
    const newMessages = savedMessages.filter(msg => !(msg.text === text && msg.time === time));
    localStorage.setItem("messages", JSON.stringify(newMessages));
}
