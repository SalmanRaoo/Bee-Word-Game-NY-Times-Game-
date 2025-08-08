function menu(x) {
    x.classList.toggle("change");
}

// function Crossword(x){
//     x.classList.toggle("change");
// }

// function Mini(x){
//     x.classList.toggle("change");
// }

let openClose = false;
let openCrosswordOptions = false;
let openMiniOptions = false;
let openConnections = false;
let openSpeelbee = false;
let openWordle = false;




function openNavBar() {
    if (openClose === false) {
        document.getElementById("menuSideBar").style.width = "390px";

        openClose = true;

    }
    else {
        document.getElementById("menuSideBar").style.width = "0";
        document.getElementById("main").style.marginLeft = "0";
        openClose = false;
    }


}

// function expand(){}

function theCrossword(){
    if(openCrosswordOptions === false){
        document.getElementById("theCrossworld-options").style.height = "150px";
        let image = document.getElementById("theCrossWord-img");
        image.src = "../wordbeegame/images/arrow-up.svg";
       openCrosswordOptions = true; 
    }
    else{
        document.getElementById("theCrossworld-options").style.height = "0";
       openCrosswordOptions = false; 
               let image = document.getElementById("theCrossWord-img");
        image.src = "../wordbeegame/images/arrow-down.svg";

    }
}


function theMini(){
    if(openMiniOptions === false){
        document.getElementById("theMini-options").style.height = "70px";
let image = document.getElementById("theMini-img");
        image.src = "../wordbeegame/images/arrow-up.svg";
       openMiniOptions = true; 
    }
    else{
        document.getElementById("theMini-options").style.height = "0";
       openMiniOptions = false; 
let image = document.getElementById("theMini-img");
        image.src = "../wordbeegame/images/arrow-down.svg";
    }
}

function theConnections(){
 if(openConnections === false){
        document.getElementById("theConnections-options").style.height = "100px";
let image = document.getElementById("theConnections-img");
        image.src = "../wordbeegame/images/arrow-up.svg";
       openConnections = true; 
    }
    else{
        document.getElementById("theConnections-options").style.height = "0";
       openConnections = false; 
let image = document.getElementById("theConnections-img");
        image.src = "../wordbeegame/images/arrow-down.svg";

    }
}

function theSpellbee(){
 if(openSpeelbee === false){
        document.getElementById("theSpellbee-options").style.height = "70px";
let image = document.getElementById("theSpellbee-img");
        image.src = "../wordbeegame/images/arrow-up.svg";
       openSpeelbee = true; 
    }
    else{
        document.getElementById("theSpellbee-options").style.height = "0";
       openSpeelbee = false; 
let image = document.getElementById("theSpellbee-img");
        image.src = "../wordbeegame/images/arrow-down.svg";
    }
}

function theWordle(){
 if(openSpeelbee === false){
        document.getElementById("theWordle-options").style.height = "110px";
let image = document.getElementById("theWordle-img");
        image.src = "../wordbeegame/images/arrow-up.svg";
       openSpeelbee = true; 
    }
    else{
        document.getElementById("theWordle-options").style.height = "0";
       openSpeelbee = false; 

let image = document.getElementById("theWordle-img");
        image.src = "../wordbeegame/images/arrow-down.svg";
    }
}

function toggleMore() {
  const moreSelect = document.getElementById("more");
  if (moreSelect.style.display === "none") {
    moreSelect.style.display = "inline";
  } else {
    moreSelect.style.display = "none";
  }
}

// im making game over here 
   const centerLetter = 'C';
const letters = ['I', 'T', 'N', 'C', 'G', 'A', 'V'];
const foundWords = new Set();

const output = document.getElementById("words");


function addToInput(event) {
  output.value += event.target.textContent;
}


const ids = ["i", "t", "n", "c", "a", "g", "v"];
ids.forEach(id => {
  document.getElementById(id).addEventListener("click", addToInput);
});


function submitWord() {
  const input = output.value.toLowerCase();
  
  if (input.length < 4) return alert("Word too short!");
  if (!input.includes(centerLetter.toLowerCase())) return alert("Must use center letter!");

  
  for (let char of input) {
    if (!letters.includes(char.toUpperCase())) {
      return alert("Invalid letters used!");
    } 
  }

  
  if (foundWords.has(input)) return alert("Already found!");

  fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${input}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Not a valid word!");
      }
      return response.json();
    })
    .then(data => {
    
     const wordList = document.getElementById("wordList");
      const wordDiv = document.createElement("div");
      wordDiv.textContent = input;
      wordList.appendChild(wordDiv);
      output.value = "";
    })
    .catch(error => {
      alert(error.message);
    });
}


