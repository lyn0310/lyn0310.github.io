document.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById("toggle-dark-mode");
    let darkMode = localStorage.getItem("dark-mode");

    if (darkMode === "enabled") {
        document.body.classList.add("dark");
        if(btn) btn.innerText = "☀️";
    } else {
        if(btn) btn.innerText = "🌙";
    }

    if (!btn) return;

    // 2. 버튼 클릭 이벤트
    btn.onclick = function () {
        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            localStorage.setItem("dark-mode", "enabled");
            btn.innerText = "☀️";
        } else {
            localStorage.setItem("dark-mode", "disabled");
            btn.innerText = "🌙";
        }
    };
});