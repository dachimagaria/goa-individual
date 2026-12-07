// // 1)
// function calculateOrder(productName, price, quantity = 1, isMember = false) {
//   let total = price * quantity;

//   switch (true) {
//     case price <= 0 || quantity <= 0:
//       return "Invalid order!";

//     case isMember && total > 100:
//       total = total - (total * 20) / 100;
//       break;

//     case !isMember && total > 200:
//       total = total - (total * 10) / 100;
//       break;

//     default:
//       return `${productName} - ${total} ლარი`;
//   }
// }

// //////////////////////////



// function bookTicket(name, age, ticketType = "standard", hasDiscount = false) {
//   if (age < 0 || age > 120) {
//     return "Invalid age!";
//   }

//   if (age < 18 && ticketType === "vip") {
//     return "VIP tickets are not available for children!";
//   }

//   let price;

//   if (ticketType === "standard") {
//     price = 15;
//   } else {
//     price = 30;
//   }

//   if (hasDiscount === true) {
//     price -= 5;
//   }

//   if (age >= 65) {
//     price -= 3;
//   }

//   if (price <= 0) {
//     price = 0;
//   }

//   return `username: ${name} , tikcet price: ${price}`;
// }

// console.log(bookTicket("dachi", 20, "vip", true));

////////////////////////////////////////

// // 3)
// function checkMembership(
//   name,
//   age,
//   trainingDays = 3,
//   hasMedicalPermission = true,
// ) {
//   switch (true) {
//     case age < 0 || age > 100:
//       return "Invalid age!";

//     case !hasMedicalPermission:
//       return "Medical permission required!";

//     case age < 16 && trainingDays > 4:
//       return "Training schedule is not allowed!";

//     case trainingDays >= 3 && age >= 16:
//       return `Full membership approved: ${name}`;

//     case trainingDays >= 1:
//       return `Basic membership approved: ${name}`;

//     default:
//       return "Invalid training schedule!";
//   }
// }

// //////////////////////////

// // 4)
// function checkPlayerStatus(
//   playerName,
//   health,
//   level,
//   hasWeapon = false,
//   energy = 100,
// ) {
//   switch (true) {
//     case health < 0 || health > 100:
//       return "Invalid health!";

//     case energy < 0 || energy > 100:
//       return "Invalid energy!";

//     case health === 0:
//       return "Player is dead!";

//     case hasWeapon && health > 50 && energy > 30:
//       return "Player is ready for battle!";

//     case level >= 10 || health > 80:
//       return "Player is strong!";

//     case energy < 20 && health < 30:
//       return "Player needs recovery!";

//     default:
//       return "Player is not ready!";
//   }
// }


// 5

// function analyzeText(text , minLength = 5 , maxLength = 20, uppercase = false){

//     let length = text.length

//     if(length < minLength){
//         return "Text is too short"
//     }else if(length > maxLength) {
//         return "Text is too long"
//     }

//     if(uppercase === true){
//         text = text.toUpperCase()
//     }
    
//     return text + length
// }

// console.log(analyzeText("goga"))






// function calculateGameScore(playerName ,  points , level , multiplier = 1 , bonusPoints = 0 , isWinner = false){

//     let totalpoints = points * multiplier + bonusPoints

//     if(isWinner === true){
//         totalpoints += 100
//     }

//     if(level >= 10){
//         totalpoints += 50d
//     }

//     if(totalpoints > 500){
//         return "Gold player: " + playerName 
//     }else if(totalpoints > 200){
//         return "Silver player: " + playerName
//     }else{
//         return "Bronze player: " + playerName
//     }
// }


// console.log(calculateGameScore("rezi" , 454 , 15 , 3 , 5 , true))


de








