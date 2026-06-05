let typingArea = document.getElementById("typing-area");
 
let a ="";
typingArea.textContent = a;
typingArea.addEventListener("input", function(){
    a = typingArea.value;
 
});




typingArea.addEventListener("keydown", function (event){
     if (event.key === "Enter"){
      let query = typingArea.value;
      window.location.href = "https://www.google.com/search?q=" + query;
     }
});



