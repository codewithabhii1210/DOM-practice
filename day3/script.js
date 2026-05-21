let inp = document.querySelector("#password");
let btn = document.querySelector("#togglePassword");
let body =  document.body;

body.style.fontFamily = "Arial, sans-serif";
body.style.display = "flex";    
body.style.flexDirection = "column";
body.style.alignItems = "center";
body.style.justifyContent = "center";
body.style.height = "100vh";
body.style.backgroundColor = "lightblue";



inp.style.padding = "10px";
inp.style.fontSize = "16px";
inp.style.border = "1px solid #ccc";
inp.style.margin = "10px";
inp.style.borderRadius = "4px";
inp.style.outline = "none";
inp.style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.1)";

btn.style.padding = "10px 20px";
btn.style.fontSize = "16px";
btn.style.border = "1px solid #ccc";
btn.style.cursor = "pointer";

btn.addEventListener("click",() => {
    if (inp.getAttribute("type") == "password") {
        inp.setAttribute("type", "text");
        btn.textContent = "Hide Password";
    } else {

        inp.setAttribute("type", "password");
        btn.textContent = "Show Password";
    }
});