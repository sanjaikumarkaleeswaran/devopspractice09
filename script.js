document.addEventListener("DOMContentLoaded", () => {

    const actionBtn = document.getElementById("actionBtn");
    const result = document.getElementById("result");
    const themeBtn = document.getElementById("themeBtn");

    let count = 0;

    actionBtn.addEventListener("click", () => {
        count++;

        const messages = [
            " Great Job!",
            " Awesome!",
            " Keep Going!",
            " You're Doing Great!",
            "⭐ Amazing Click!"
        ];

        const randomMessage =
            messages[Math.floor(Math.random() * messages.length)];

        result.innerHTML =
            `${randomMessage}<br>You clicked ${count} times`;
    });

    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        if(document.body.classList.contains("dark")){
            themeBtn.textContent = "☀️ Light Mode";
        } else {
            themeBtn.textContent = " Dark Mode";
        }
    });

});
