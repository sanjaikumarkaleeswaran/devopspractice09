const actionBtn = document.getElementById("actionBtn");
const result = document.getElementById("result");
const themeBtn = document.getElementById("themeBtn");

let count = 0;

actionBtn.addEventListener("click", () => {
    count++;

    result.innerHTML =
        ` You clicked the button ${count} times!`;
});

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeBtn.innerHTML = "☀️ Light Mode";
    }else{
        themeBtn.innerHTML = " Dark Mode";
    }
});