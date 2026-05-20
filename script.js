let URL = "https://riddles-api.vercel.app/random";

let joke = document.getElementById("joke");
let punchLine = document.getElementById("punchLine");
let getJoke = document.getElementById("getJoke");

let apiFetch = async () => {
    console.log("Fetching api...");
    let response = await fetch(URL);
    console.log(response.status);
    let data = await response.json();
    console.log(data);
    joke.innerText= data.riddle;
    punchLine.innerText = data.answer;
};

getJoke.addEventListener("click", apiFetch);









// let URL = "https://official-joke-api.appspot.com/jokes/random";

// let joke = document.getElementById("joke");
// let punchLine = document.getElementById("punchLine");
// let getJoke = document.getElementById("getJoke");

// let apiFetch = async () => {
//     console.log("Fetching api...");
//     let response = await fetch(URL);
//     console.log(response.status);
//     let data = await response.json();
//     console.log(data.setup);
//     console.log(data.punchline);
//     joke.innerText = data.setup;
//     punchLine.innerText = data.punchline;
// };

// getJoke.addEventListener("click", apiFetch);



// let URL = "https://jsonplaceholder.typicode.com/posts";

// let apiFetch = async ()=>{
//     console.log("Fetching api...");
//     let response = await fetch(URL);
//     console.log(response.status);
//     let data = await response.json();
//     console.log(data.text);
// }

// apiFetch();