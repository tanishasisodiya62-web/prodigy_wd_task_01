function openMenu(){
    document.getElementById("menubar").style.right = "0";
}

function closeMenu(){
    document.getElementById("menubar").style.right = "-200px";
}

window.addEventListener("scroll", function(){

let navbar = document.querySelector(".container");

if(window.scrollY > 50){
navbar.classList.add("scrolled");
}
else{
navbar.classList.remove("scrolled");
}

});