const photos=[
    {
        img:"assets/pic1.jpg",
        title:"20to21 Birthday",
        text:"The day another beautiful chapter began. 🎂"
    },
    {
        img:"assets/pic2.jpg",
        title:"That Smile",
        text:"One of those moments that deserved to be archived forever."
    },
    {
        img:"assets/pic3.jpg",
        title:"Evidence 03",
        text:"Subject displaying extremely funny surprised expressions."
    },
    {
        img:"assets/pic4.jpg",
        title:"Evidence 04",
        text:"Some moments are too precious to fade."
    }
];


const board=document.querySelector(".evidence-board");


board.innerHTML="";


photos.forEach(photo=>{


    board.innerHTML+=`


        <div class="photo-card">


            <div class="pin"></div>


            <img src="${photo.img}">


            <h3>${photo.title}</h3>


            <p>${photo.text}</p>


        </div>


    `;


});