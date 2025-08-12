// async function fetchData() {
//     try {
//         let response = await fetch('./curr.json');
//         let currencyData = await response.json();
//         console.log(currencyData);
        
//         for (let i = 0; i < currencyData.length; i++) {
//             let div = document.createElement('div');
//             div.className = 'currency';
//             let currencyName = document.createTextNode(currencyData[i]);
//             div.appendChild(currencyName);
//             document.body.appendChild(div);
//         }
//     }catch(reason) {
//         console.log(Error(`Error fetching data: ${reason}`));
//     } finally {
//         console.log('Fetch attempt completed');
//     }
// }

// fetchData()


// fetch('./curr.json').then (response => {
//     let myData = response.json();
//     return myData;
//     }).then (data => {
//         let  amount = document.querySelector('.auto')
//         let egp = document.querySelector('.egp span')
//         let sar = document.querySelector('.sar span')

//         egp.innerHTML = Math.round(amount.value * data.results["EGP"])
//         sar.innerHTML = Math.round(amount.value  * data.results["SAR"])

//         console.log(data.results["EGP"])
//         console.log(data.results["SAR"])
//     })





// fetch('./curr.json')
// .then(response => response.json())
// .then(data => {
//     // Populate select options dynamically
//     const select = document.getElementById('sec');
//     select.innerHTML = '';
//     for (const currency in data.results) {
//         const option = document.createElement('option');
//         option.value = currency;
//         option.textContent = currency;
//         select.appendChild(option);
//     }

//     // Update currency values on input or select change
//     const amountInput = document.querySelector('.auto');
//     const egp = document.querySelector('.egp span');
//     const sar = document.querySelector('.sar span');

//     function updateCurrency() {
//     const amount = parseFloat(amountInput.value) || 0;
//       egp.innerHTML = `${Math.round(amount * data.results["EGP"])} LE`;
//       sar.innerHTML = `${Math.round(amount * data.results["SAR"])} SAR`;
//     }

//     amountInput.addEventListener('input', updateCurrency);
//     select.addEventListener('change', updateCurrency);
//     updateCurrency();
// });



// let ele = document.querySelector(".scroller")

// let height = document.documentElement.scrollHeight - document.documentElement.clientHeight

// console.log(document.documentElement.scrollHeight)
// console.log(document.documentElement.clientHeight)
// console.log(height)


// window.addEventListener('scroll', function () {
//   let scrollTop = this.document.documentElement.scrollTop
//   ele.style.width = `${(scrollTop / height) * 100}%`
// })


// // how to make a counter that counts up to a number when the user scrolls to a specific section
// let nums = document.querySelectorAll('.nums .num');
// let section = document.querySelector('.three')
// let started = false;  // Flag to check if counting has started


// window.onscroll = () => {
//   if (window.scrollY >= section.offsetTop) {
    
//     if(!started) {
//       nums.forEach(num => startCount(num));
//     }
//     started = true; // Prevents the counter from starting again 
//   }
// }


// function startCount(el) {
//   let goal = el.dataset.goal;
  
//   let counter =setInterval(() => {
//     el.textContent++;
//     if (el.textContent === goal) {
//       clearInterval(counter);
//     }
//   },2000 / goal);
// }



// array of words 

const words = [
    "hello",
    "programming",
    "javascript",
    "developer",
    "web",
    "design",
    "code",
    "function",
    "variable",
    "array",
    "object",
    "loop",
    "condition",
    "syntax",
    "debugging",
    "algorithm",
    "performance",
    "optimization",
    "asynchronous",
    "synchronous",
    "promise",
    "callback",
    "event",
    "listener",
    "closure",
    "scope",
    "module",
    "component",
    "framework",
    "library",
]

// setting levels 
const levels = {
    "easy": 5,
    "normal": 3,
    "hard": 2
}

let defaultLevelName =  "normal"; // change level from here 
let defaultLevelTime = levels[defaultLevelName]; // default time for the level

// catch selectors 
let startButton = document.querySelector(".start");
let lvlNameSpan = document.querySelector(".message .lvl"); 
let secondsSpan = document.querySelector(".message .second"); 
let theWord = document.querySelector(".the-word");
let upcomingWords = document.querySelector(".upcoming-words");
let input = document.querySelector(".input");
let timeLeftSpan = document.querySelector(".time span");
let scoreGot = document.querySelector(".score .got");
let scoreTotal = document.querySelector(".score .total");
let finishMessage = document.querySelector(".finish");


// setting level name + seconds + score
lvlNameSpan.innerHTML = defaultLevelName;
secondsSpan.innerHTML = defaultLevelTime; 
timeLeftSpan.innerHTML = defaultLevelTime;
scoreTotal.innerHTML = words.length;


// disable paste event 
input.onpaste = function () {
    return false;
}


// start game 
startButton.onclick = function () {
    this.remove();
    input.focus();
genWords()
    // generate word function 

}

function genWords() {
    // get random word from words array 
    let randomWord = words[Math.floor(Math.random() * words.length)];
    
    // get word index 
    let wordIndex = words.indexOf(randomWord);

    // remove the word from the array 
    words.splice(wordIndex, 1)

    // show the random word 
    theWord.innerHTML = randomWord;

    // empty upcoming words
    upcomingWords.innerHTML = "";

    // generate upcoming words
    for (let i = 0; i < words.length; i++) { 
        let div = document.createElement("div");
        let text = document.createTextNode(words[i]);
        div.appendChild(text);
        upcomingWords.appendChild(div);
    }
    
    // call start play function
    startPlay()
}


function startPlay() {
    timeLeftSpan.innerHTML = defaultLevelTime;
    let start = setInterval(() => {
    timeLeftSpan.innerHTML--;
    if (timeLeftSpan.innerHTML === "0") {
        // clear counter 
        clearInterval(start);

        // compare words
        if (theWord.innerHTML.toLowerCase() === input.value.toLowerCase()) {
            // empty input value
            input.value = "";
            // increase score 
            scoreGot.innerHTML++;
            if (words.length > 0 ) {
                // call generate words function
                genWords();
            } else {
            let span = document.createElement("span");
            span.className = "good";
            let textSpan = document.createTextNode("Good job shithead");
            span.appendChild(textSpan);
            finishMessage.appendChild(span);
            // remove upcoming words
            upcomingWords.remove();
            }
        } else {
            let span = document.createElement("span");
            span.className = "bad";
            let textSpan = document.createTextNode("WRONG shithead");
            span.appendChild(textSpan);
            finishMessage.appendChild(span);
        }
    } 

    },1000)
}

