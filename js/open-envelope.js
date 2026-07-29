const button = document.getElementById("openEnvelope");
const envelope = document.querySelector(".envelope");

button.addEventListener("click", function (e) {

    e.preventDefault();

    envelope.classList.add("open");

    setTimeout(() => {

        document.getElementById("convite").scrollIntoView({
            behavior: "smooth"
        });

    }, 1200);

});
setTimeout(()=>{


    const welcome = document.createElement("div");


    welcome.className="welcome-message";


    welcome.innerHTML=`

        <p>
        Seja bem-vindo ao nosso convite
        </p>

        <strong>
        Kevin & Ruth
        </strong>

    `;


    document.body.appendChild(welcome);



    setTimeout(()=>{

        welcome.classList.add("show");

    },100);



},1200);
setTimeout(()=>{

    document.querySelector(".welcome-message")
    .classList.remove("show");


},3500);