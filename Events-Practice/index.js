// var start, end;

// // Forward Counting

// // start = +prompt("Enter start number (e.g., 1): ");
// // end = +prompt("Enter end number (e.g., 20): ");

// // var result = "Forward Counting: "
// // for(var i=start; i <= end; i++){
// //     result += i;
// //     if(i < end){
// //         result += " → "
// //     }
// // }
// // console.log(result);


// // Backward Counting

// // start = +prompt("Enter Start Number (e.g., 20): ");
// // end = +prompt("Enter End Number (e.g., 1): ");

// // var result = "Backward Counting: "
// // for(var i=start; i >= end; i--){
// //     result += i;
// //     if(i > end){
// //         result += " → "
// //     }
// // }
// // console.log(result);

// // Multiplication Table

// // var table = +prompt("Enter a number (1-10) for the multiplication table: ");
// // start = +prompt("Enter Start Number (e.g., 1): ");
// // end = +prompt("Enter End Number (e.g., 10): ");

// // for (var i=start; i <= end; i++){
// //     console.log(`${table} x ${i} = ${table * i}`);
// // }

// // Even Numbers

// start = +prompt("Enter Start Number (e.g., 2): ");
// end = +prompt("Enter End Number (e.g., 16): ");

// var result = "Even Numbers: "
// var evenNumber = []
// for (var i = start; i <= end; i++) {
//     if (i % 2 === 0) {
//         evenNumber.push(i);
//     }
// }

// if (evenNumber.length !== 0) {
//     result += evenNumber.join(" → ");
// }
// console.log(result);


// // Odd Numbers

// // start = +prompt("Enter Start Number (e.g., 1): ");
// // end = +prompt("Enter End Number (e.g., 9): ");

// var result = "Odd Numbers: "
// var oddNumber = []
// for (var i = start; i <= end; i++) {
//     if (i % 2 !== 0) {
//         oddNumber.push(i);
//     }
// }

// if (oddNumber.length !== 0) {
//     result += oddNumber.join(" → ");
// }
// console.log(result);


// Specific word  change
// var str = "ajj Quiz cancel hogaya hai.... bchy bht hi zyada khush hen.";

// console.log(str);
// str = str.slice(0,9) + "postpond" +str.slice(15)
// console.log(str);


// Specific word  change using loops 
// var str = "ajj Quizz cancel hogaya hai.... bchy bht hi zyada khush hen.";

// for (var i = 0; i < str.length; i++) {
//   if (str.slice(i, i + 6) === "hogaya") {
//     str = str.slice(0,i) + "postpond" +str.slice(i+6)
//     break;
//   }
// }
// console.log(str); 


// console.log(str.charAt(4)); // Q
// console.log(str.charAt()); // 0 -- a
// console.log(str.charAt(str.length-1)); 
// console.log(str.charAt(str.length-2)); // a

// console.log(Math.round(-6.565));
// console.log(Math.round(-3.5));


// console.log(Math.random());
// console.log(Math.floor(Math.random() * 10)+1);


// var userInput = +prompt("Guess the Number between 1 to 10");
// var correctAns = Math.floor(Math.random() * 10) + 1;

// if (userInput === correctAns) {
//   console.log("Congratulations, You win!");
// } else if (userInput === correctAns +1  || userInput === correctAns -1) {
//   console.log("Almost there, The correct number is ", correctAns , "!");
// } else {
//   console.log("bhago  yaha se ");
// }

// =================> Capitilzed 1st word of prompt
// //////// 1st Method

// var str = "almas kanwal arain";
// str = str.split(" ")

// for(var i=0; i < str.length; i++){
//   str[i] = str[i][0].toUpperCase() + str[i].slice(1).toLowerCase()
// }
// str = str.join(" ")
// console.log(str);

// /////////// 2nd Method
// var txt = "almas kanwal arain";
// console.log(txt);

// var words = txt.split(" ");
// console.log(words);

// var capitilized = "";

// for(var i=0; i < words.length; i++){
//   var word = words[i];
//   console.log("Words of Array: ", word);

//   capitilized += word.charAt(0).toUpperCase() + word.slice(1) + " "
// }
// console.log(capitilized);

// //////////// 3rd Method 
// var data = "mern stack development";
// // console.log(data);

// // var dataStr = data.indexOf(" ");
// // console.log(dataStr);

// var capitilized = "";
// var dataStr = data.indexOf(" ");

// for(var i=0; i < data.length; i++){
//   capitilized += data.charAt(0).toUpperCase() + data.slice(1) + " "
// }

// console.log(capitilized);





// var data = "mern stack development";
// var capitalized = "";
// var start = 0;

// while (start < data.length) {
//     var space = data.indexOf(" ", start);
//     if (space === -1) space = data.length;

//     var word = data.slice(start, space);
//     capitalized += word.charAt(0).toUpperCase() + word.slice(1) + " ";

//     start = space + 1;
// }

// console.log(capitalized); 



// var data = "mern stack development";
// var capitalized = "";
// var remaining = data;

// while (remaining.length > 0) {
//     var space = remaining.indexOf(" "); 
//     if (space === -1) {
//         capitalized += remaining.charAt(0).toUpperCase() + remaining.slice(1);
//         break;
//     }

//     var word = remaining.slice(0, space);
//     capitalized += word.charAt(0).toUpperCase() + word.slice(1) + " ";

//     remaining = remaining.slice(space + 1);
// }

// console.log(capitalized); 

// let str = "Hello World";
// console.log(/World/.test(str));   // true

// let str = "cat, dog, Cat, bird";
// let result = str.match(/cat/gi);
// console.log(result);

// console.log(typeof parseFloat("3"));
// console.log(typeof ("200" + "150"));
// var dec = 34.556332324;
// console.log(typeof dec.toFixed(1));

// var date = new Date();
// console.log(date);
// console.log(date.getDay());
// console.log(date.getMonth());
// console.log(date.getDate());
// console.log(date.getFullYear());
// console.log(date.getHours());
// console.log(date.getMinutes());
// console.log(date.getSeconds());
// console.log(date.getMilliseconds());

// let date = new Date();
// console.log("Original Date: " + date);


// date.setFullYear(2030);   // year change
// date.setMonth(11);        // December (0 = Jan, 11 = Dec)
// date.setDate(25);         // 25th day
// date.setHours(10);        // 10 AM
// date.setMinutes(15);      // 15 minutes
// date.setSeconds(0);       // 0 seconds
// date.setMilliseconds(500);// half a second

// console.log("Updated Date: " + date);


// let day = 3;

// switch(day) {
//   case 1:
//     console.log("Monday");
//   case 2:
//     console.log("Tuesday");
//   case 3:
//     console.log("Wednesday");
//   case 4:
//     console.log("Thursday");
//   case 5:
//     console.log("Friday");
//   default:
//     console.log("Weekend (Saturday/Sunday)");
// }


// ================= OnClick Event =================

// =================== READ MORE PARA / READ LESS PARA

function readMore() {
  var morePara = `
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto, neque. Dolorum, quia? Modi perspiciatis nostrum accusamus. Tempora rem deserunt optio accusamus cumque, eius, laudantium asperiores dolores repudiandae maiores accusantium doloribus ducimus aliquid eligendi neque qui iusto beatae. Suscipit inventore fuga impedit quasi exercitationem ex, quaerat tempora omnis molestias et mollitia.
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto, neque. Dolorum, quia? Modi perspiciatis nostrum accusamus. Tempora rem deserunt optio accusamus cumque, eius, laudantium asperiores dolores repudiandae maiores accusantium doloribus ducimus aliquid eligendi neque qui iusto beatae. Suscipit inventore fuga impedit quasi exercitationem ex, quaerat tempora omnis molestias et mollitia. <strong><a href="JavaScript:void(0);" onclick="readLess()">Read Less</a></strong>
  `;
  document.getElementById("para").innerHTML = morePara;
}

function readLess() {
  var shortPara = `
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto, neque. Dolorum, quia? Modi perspiciatis nostrum accusamus. Tempora rem deserunt optio accusamus cumque, eius, laudantium asperiores dolores repudiandae maiores accusantium doloribus ducimus aliquid eligendi neque qui iusto beatae. Suscipit inventore fuga impedit quasi exercitationem ex, quaerat tempora omnis molestias et mollitia. <strong><a href="JavaScript:void(0);" onclick="readMore()">Read More...</a></strong>
  `
  document.getElementById("para").innerHTML = shortPara;
}

// ===================  OnClick Links 
function popup() {
  var greet = alert("Hi Almas! How are you?");
}

// ===================  OnClick Buttons
function greetUser() {
  var user = prompt("Enter your name: ");
  var greetuser = alert("Hi! " + user + " How are you?");
}

function emailSub() {
  var email = document.getElementById("email").value;
  if (email === "") {
    alert("Email is required");
  } else {
    alert("You entered successfully");
  }
}

// =================== onBlur Event ===================
function fillCity() {
  var cityName;
  var zipEntered = document.getElementById("zip").value;
  switch (zipEntered) {
    case "11111":
      cityName = "Karachi";
      break;
    case "22222":
      cityName = "Lahore";
      break;
    case "33333":
      cityName = "Nawabshah";
      break;
    default:
      cityName = "Wrong"
  }
  document.getElementById("city").value = cityName;
}

// 1) Reading Values
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  var username = document.getElementById("username").value;
  var email = document.getElementById("email").value;

  console.log("Username:", username);
  console.log("Email:", email);
});

// <!-- ///////////// Reading and setting paragraph text  -->

function showList() {
  var list = `
  <ul>
    <li>Biryani</li>
    <li>Pasta</li>
    <li>Pizza</li>
    <li>Chicken Tikka</li>
    <li>Fries</li>
  </ul>

  <button onclick="removeList()">Remove Food List</button>
  `;

  document.getElementById("list").innerHTML = list;
}

function removeList() {
  var list = `
    <button onclick="showList()">Show Food list</button>
  `;
  document.getElementById("list").innerHTML = list;
}

// ///////////// Manipulating images and text
function makeBig() { 
  var image = document.getElementById("flower"); 
  image.className += " big"; 
}

