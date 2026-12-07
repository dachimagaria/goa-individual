// 1)let name = "Goga"
// let age = 20

// function showInfo() {
//     console.log(name)
//     console.log(age)
// }

// showInfo()

// დავალება:
// 1. ახსენი, რატომ შეუძლია ფუნქციას name-ისა და age-ის გამოყენება.

// რადგან name და age globalscope ია

// 2. შექმენი კიდევ ერთი ფუნქცია და იქაც გამოიტანე ორივე ცვლადი.

//

// 3. შეცვალე name ფუნქციის გარეთ და ხელახლა გამოიძახე ფუნქცია.

///////////////////////////////////////////////////

// 2)function test() {
//     let number = 100
//     console.log(number)
// }

// test()

// console.log(number)

// დავალება:
// 1. ივარაუდე, რა მოხდება კოდის გაშვებისას.

//  36 ხაზი არ შესრულდება რადგან number ბლოკში არის და 36 ხაზი კოდი არ იმუშავებს

// 2. რატომ ვერ ვიყენებთ number-ს ფუნქციის გარეთ?

// რადგან ჩვენ number ფუნქციაში გვაქვს შექმნილი

// 3. დაამატე ფუნქციის გარეთ მეორე ცვლადი და გამოიყენე ის ფუნქციის შიგნით.

/////////////////////////

// 3)let age = 15

// if (true) {
//     let age = 20
//     console.log(age)
// }

// console.log(age)

// დავალება:
// 1. გამოიცანი, რას გამოიტანს ორივე console.log().

// block ში მდებარე console.log() გამოიტანს 20
// და block-ის გარეთ მდებარე  console.log() გამოიტანს 15

// 2. რატომ არ იცვლება გარე age?

// იმიტომ არ იცვლება რომ მეორე age შექმნილია block-ში

// 3. იგივე მაგალითი გააკეთე const-ით.
// 4. სცადე იგივე კოდი var-ით და დააკვირდი განსხვავებას.

/////////////////////

// 4)let color = "red"

// function changeColor() {
//     let color = "blue"

//     if (true) {
//         let color = "green"
//         console.log(color)
//     }

//     console.log(color)
// }

// changeColor()

// console.log(color)

// დავალება:
// 1. გამოიტანე ყველა console.log()-ის შედეგი.
// პირველი გამოიტანს green
// მეორე გამოიტანს blue
// მესამე გამოიტანს red

// 2. ახსენი, რატომ გამოაქვს თითოეულს განსხვავებული მნიშვნელობა.
// რადგან სამივე ცვლადი შექმნილია განსხავებულ block-ში

// 3. წაშალე შიდა let color და დააკვირდი შედეგს.

///////////////////

// 5) function calculate() {
//     let x = 30

//     if (true) {
//         let y = 40
//         let z = 50

//         console.log(x)
//         console.log(y)
//         console.log(z)
//     }

//     console.log(x)
//     console.log(y)
//     console.log(z)
// }

// calculate()

// console.log(x)
// console.log(y)

// დავალება:
// 1. თითოეულ console.log()-თან მიუწერე, რა შედეგს ელოდები.

// console.log(x) --> 30
// console.log(y) --> 40
// console.log(z) --> 50

// 2. მიუთითე, რომელ Scope-შია თითოეული ცვლადი.

// 3. იპოვე ის console.log(), რომელიც შეცდომას გამოიწვევს.
// 4. ახსენი, რატომ არ არის ხელმისაწვდომი z ფუნქციის გარკვეულ ნაწილებში.
////////////////////////
// 6)

// let movies = ["Avatar", "Titanic", "Joker", "Interstellar", "Inception"]

// console.log(movies[0])
// console.log(movies[2])
// console.log(movies[4])

// movies[2] = "Batman"
// movies[0] = "Spider-Man"

// console.log(movies)

// 1. გამოიტანე პირველი ფილმი.
// 2. გამოიტანე მესამე ფილმი.
// 3. გამოიტანე ბოლო ფილმი.
// 4. შეცვალე "Joker" და ჩაწერე "Batman".
// 5. შეცვალე "Avatar" და ჩაწერე "Spider-Man".
// 6. გამოიტანე განახლებული სია.

////////////////////////////////////////////

// 7)
//  let games = ["Minecraft", "GTA", "FIFA", "CS2", "Roblox", "Fortnite"]

// games[1] = "PUBG"
// games[3] = "Valorant"
// console.log(games[0])
// console.log(games[2])
// console.log(games[4])
// console.log(games)

// 1. შეცვალე მეორე ელემენტი "PUBG"-ით.
// 2. შეცვალე მეოთხე ელემენტი "Valorant"-ით.
// 3. შეცვალე ბოლო ელემენტი "RDR2"-ით.
// 4. გამოიტანე პირველი, მესამე და მეხუთე ელემენტები.
// 5. გამოიტანე განახლებული სია.

////////////////////////////////////////////

// 8)
// let scores = [45, 67, 89, 34, 56, 90, 72]

// scores[0] = 10
// scores[2] = 100
// scores[6] = 5
// scores[1] = scores[3]

// console.log(scores[0])
// console.log(scores[2])
// console.log(scores[6])
// console.log(scores[1])

// 1. პირველი მოსწავლის ქულა გაზარდე 10 ქულით.
// 2. მესამე მოსწავლის ქულა შეცვალე 100-ით.
// 3. ბოლო მოსწავლის ქულა შეამცირე 5 ქულით.
// 4. მეორე და მეოთხე მოსწავლეების ქულები გაცვალე.
// 5. გამოიტანე ყველა შეცვლილი ქულა ცალ-ცალკე.

////////////////////////////////////////////

// // 9)
// let names = ["Goga", "Nika", "Ana", "Luka", "Saba", "Mariam", "Gio", "Data"];

// names[0] = "George"
// names[2] = "Anastasia"
// names[7] = "david"
// names[3] = names[6]

// console.log(names[0])
// console.log(names[1])
// console.log(names[2])
// console.log(names[3])

// console.log(names[4])
// console.log(names[5])
// console.log(names[6])
// console.log(names[7])

// შეასრულე შემდეგი მოქმედებები:
// 1. პირველი ელემენტი შეცვალე "George"-ით.
// 2. მესამე ელემენტი შეცვალე "Anastasia"-ით.
// 3. ბოლო ელემენტი შეცვალე "David"-ით.
// 4. მეორე და მეხუთე ელემენტები გაცვალე.
// 5. მეოთხე და მეშვიდე ელემენტები გაცვალე.
// 6. გამოიტანე პირველი ოთხი ელემენტი ცალ-ცალკე.
// 7. გამოიტანე ბოლო ოთხი ელემენტი ცალ-ცალკე.

////////////////////////////////////////////

// 10)შექმენი სია, რომელშიც იქნება 10 სხვადასხვა ელემენტი (შეგიძლია გამოიყენო სახელები, რიცხვები ან პროდუქტები).


// let lot_of_words = [1 , 2 , 6 , 4 , 5 , 3 , "dachi" , 9 , 8 , 10 ]

// lot_of_words[0] = lot_of_words[2]
// lot_of_words[2] = lot_of_words[4]
// lot_of_words[7] = lot_of_words[9]
// lot_of_words[9] = lot_of_words[8]
// lot_of_words[6] = lot_of_words[0]
// lot_of_words[0] = "gio"
// lot_of_words[0] = "gega"

// console.log(lot_of_words[0])
// console.log(lot_of_words[1])
// console.log(lot_of_words[2])
// console.log(lot_of_words[3])
// console.log(lot_of_words[4])
// console.log(lot_of_words[5])
// console.log(lot_of_words[6])
// console.log(lot_of_words[7])
// console.log(lot_of_words[8])
// console.log(lot_of_words[9])



// შეასრულე შემდეგი მოქმედებები:
// 1. შეცვალე პირველი, მესამე და მეხუთე ელემენტები.
// 2. შეცვალე ბოლო სამი ელემენტი.
// 3. აიღე ორი ნებისმიერი ინდექსი და გაცვალე მათი ელემენტები.
// 4. ერთი და იმავე ელემენტს ორჯერ შეუცვალე მნიშვნელობა.
// 5. საბოლოოდ გამოიტანე სიის ყველა ელემენტი ცალ-ცალკე.
