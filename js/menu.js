const floatingNav = document.getElementById("floatingNav");


window.addEventListener("scroll",()=>{


    if(window.scrollY > 400){

        floatingNav.classList.add("active");

    }else{

        floatingNav.classList.remove("active");

    }


});