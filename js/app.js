
//En JS funktion som anropar web apiet och lägger ut resultatet på sidan med DOM manipulation
const GetData = () => {

    let url = "https://jsonplaceholder.typicode.com/posts";

    //1. Anropa web API med angiven URL
    fetch(url)
    //2.Vi får tillbaka en response från webbservern. Här tar vi ut jsondatat från responsen
    .then(response => response.json())
    //3.Vi gör något med jsondata. I detta fall lägger it det på webbsidan
    .then(posts =>{

        //Loopa igenom alla objekt som finns i arrayen.
        posts.forEach(post => {
            let container = document.createElement("div");
            container.style.border = "1px solid black";
            container.style.margin = "5px";
            container.style.padding="10px";

            let header = document.createElement("h3");
            header.innerText= post.title;
            
            let body = document.createElement("p");
            body.innerText = post.body;

            //Vi kopplar header och body till containern.
            container.appendChild(header);
            container.appendChild(body);

            //Vi pekar på den färdiga diven data och lägger in containern där
            document.querySelector("#data").appendChild(container);

        });
    });

    
}

//Detta gör att funktionen kommer att köras när webbsidan laddas
GetData();