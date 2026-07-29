const historiaCards = document.querySelectorAll(".historia-card");


window.addEventListener("scroll",()=>{


historiaCards.forEach(card=>{


const position = card.getBoundingClientRect().top;


if(position < window.innerHeight - 100){

card.classList.add("active");

}


});


});
const eventos = document.querySelectorAll(".evento");


window.addEventListener("scroll",()=>{

    eventos.forEach(evento=>{

        const posicao = evento.getBoundingClientRect().top;


        if(posicao < window.innerHeight - 100){

            evento.classList.add("active");

        }

    });

});
const elementsReveal = document.querySelectorAll(".reveal");


function revealOnScroll(){


    elementsReveal.forEach(element=>{


        const position =
        element.getBoundingClientRect().top;


        const windowHeight =
        window.innerHeight;



        if(position < windowHeight - 120){


            element.classList.add("active");


        }


    });


}



window.addEventListener(
    "scroll",
    revealOnScroll
);


revealOnScroll();