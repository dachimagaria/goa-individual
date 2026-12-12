// let students = ["Goga", "Dachi", "Nika", "Saba", "Ana", "Ia"];

// students.unshift("Giorgi", "Luka");
// students.shift();
// students.pop();
// students.push("Mari", "Tako", "Dato");

// let middleStudents = students.slice(2, 5);
// let allStudents = students.concat(["Sandro", "Elene", "Nino"]);

// console.log("1)", students);
// console.log(middleStudents);
// console.log(allStudents);
// console.log(students.length, allStudents.length);
// console.log(Array.isArray(students), Array.isArray(middleStudents), Array.isArray(allStudents));

// //////////////////////////

// let products = ["Laptop", "Mouse", "Keyboard", "Monitor"];
// let newProducts = ["Phone", "Tablet", "Watch"];
// let extraProducts = [["Camera", "Microphone"], ["Speaker", "Headphones"]];

// products.push("Printer", "Charger");
// products.shift();
// products.unshift("Computer", "Smart TV");
// products.pop();

// let combinedProducts = products.concat(newProducts);
// let flatProducts = extraProducts.flat();
// let firstFourProducts = combinedProducts.slice(0, 4);

// console.log("2)", products);
// console.log(combinedProducts);
// console.log(flatProducts);
// console.log(firstFourProducts);

// //////////////////////////

// let games = ["Minecraft", "GTA", "FIFA", "Roblox", "Fortnite", "Among Us"];

// games.unshift("Valorant", "CS2");
// games.shift();
// games.shift();
// games.push("Elden Ring", "Cyberpunk", "RDR2");
// games.pop();
// games.splice(3, 0, "God of War", "Spider-Man");
// games.splice(4, 2);

// let newGames = games.toSpliced(2, 1, "The Witcher 3");

// console.log("3)", games);
// console.log(newGames);

// //////////////////////////

// let menu = ["Pizza", "Burger", "Salad", "Pasta", "Soup"];
// let drinks = ["Water", "Juice", "Lemonade"];
// let desserts = [
//     ["Cake", "Ice Cream"],
//     ["Donut", "Cookie"]
// ];

// menu.unshift("Khinkali", "Khachapuri");
// menu.pop();
// menu.push("Steak", "Fries", "Sushi");
// menu.splice(2, 0, "Chicken");

// let lastFour = menu.slice(-4);
// let fullMenu = menu.concat(drinks);
// let flatDesserts = desserts.flat();
// let newMenu = menu.toSpliced(0, 1, "Sandwich");

// console.log("4)", menu);
// console.log(lastFour);
// console.log(fullMenu);
// console.log(flatDesserts);
// console.log(newMenu);
// console.log(Array.isArray(menu), Array.isArray(lastFour), Array.isArray(fullMenu), Array.isArray(flatDesserts), Array.isArray(newMenu));

// //////////////////////////

// let movies = ["Avatar", "Titanic", "Interstellar", "Joker"];
// let newMovies = ["Inception", "Gladiator"];
// let categories = [
//     ["Action", "Comedy"],
//     ["Drama", "Horror"],
//     ["Adventure", "Fantasy"]
// ];

// movies.unshift("The Matrix", "John Wick");
// movies.shift();
// movies.push("Iron Man", "Batman", "Superman");
// movies.splice(-2, 2);
// movies.splice(3, 0, "Avengers", "Thor");

// let secondHalf = movies.slice(Math.floor(movies.length / 2));
// let allMovies = movies.concat(newMovies);
// let flatCategories = categories.flat();
// let replacedMovies = movies.toSpliced(0, 2, "Jaws", "Rocky");

// console.log("5)", movies);
// console.log(secondHalf);
// console.log(allMovies);
// console.log(flatCategories);
// console.log(replacedMovies);

// console.log(movies.length, secondHalf.length, allMovies.length, flatCategories.length, replacedMovies.length);

// console.log(Array.isArray(movies), Array.isArray(secondHalf), Array.isArray(allMovies), Array.isArray(flatCategories), Array.isArray(replacedMovies));

// //////////////////////////

// let songs = ["Believer", "Perfect", "Faded", "Memories", "Numb"];
// let newSongs = ["Lovely", "Counting Stars", "Happier"];
// let oldSongs = [["Shape of You", "Bad Habits"], ["Thunder", "Demons"]];

// songs.unshift("Animals", "Faded");
// songs.shift();
// songs.push("Stay", "Heat Waves", "Closer");
// songs.splice(-2, 2);
// songs.splice(3, 0, "Blinding Lights", "Starboy");

// let selectedSongs = songs.slice(2, 5);
// let allSongs = songs.concat(newSongs);
// let flatOldSongs = oldSongs.flat();
// let replacedSongs = songs.toSpliced(0, 2, "Perfect", "Memories");

// console.log("6)", songs);
// console.log(selectedSongs);
// console.log(allSongs);
// console.log(flatOldSongs);
// console.log(replacedSongs);
// console.log(songs.length, replacedSongs.length);

// //////////////////////////

// let players = ["Messi", "Ronaldo", "Neymar", "Mbappe", "Haaland"];
// let substitutes = ["Salah", "Kane", "Vinicius"];
// let teams = [
//     ["Real Madrid", "Barcelona"],
//     ["Liverpool", "Manchester City"]
// ];

// players.push("Bellingham", "De Bruyne");
// players.shift();
// players.unshift("Lewandowski", "Modric");
// players.pop();
// players.splice(2, 2, "Yamal", "Pedri");

// let lastFourPlayers = players.slice(-4);
// let allPlayers = players.concat(substitutes);
// let flatTeams = teams.flat();
// let newPlayers = players.toSpliced(1, 2);

// console.log("7)", players);
// console.log(lastFourPlayers);
// console.log(allPlayers);
// console.log(flatTeams);
// console.log(newPlayers);
// console.log(players.length, lastFourPlayers.length, allPlayers.length, flatTeams.length, newPlayers.length);

// //////////////////////////

// let destinations = ["Paris", "Rome", "London", "Berlin", "Madrid"];
// let newDestinations = ["Tokyo", "Dubai", "New York"];
// let countries = [
//     ["Georgia", "Armenia"],
//     ["France", "Italy"],
//     ["Germany", "Spain"]
// ];

// destinations.unshift("Athens", "Prague");
// destinations.pop();
// destinations.push("Tokyo", "Dubai", "New York");
// destinations.splice(0, 2);
// destinations.splice(2, 0, "Istanbul", "Vienna");

// let firstFour = destinations.slice(0, 4);
// let allDestinations = destinations.concat(newDestinations);
// let flatCountries = countries.flat();
// let replacedDestinations = destinations.toSpliced(2, 1, "Seoul", "Osaka");

// console.log("8)", destinations);
// console.log(firstFour);
// console.log(allDestinations);
// console.log(flatCountries);
// console.log(replacedDestinations);

// console.log(Array.isArray(destinations), Array.isArray(firstFour), Array.isArray(allDestinations), Array.isArray(flatCountries), Array.isArray(replacedDestinations));

// //////////////////////////

// let games2 = ["Minecraft", "GTA V", "FIFA", "Fortnite", "CS2"];
// let popularGames = ["Roblox", "Valorant", "Dota 2"];
// let gameTypes = [
//     ["Action", "Adventure"],
//     ["Sport", "Racing"],
//     ["Strategy", "Horror"]
// ];

// games2.unshift("PUBG", "Apex Legends");
// games2.shift();
// games2.push("Elden Ring", "Genshin Impact", "RDR2");
// games2.splice(-2, 2);
// games2.splice(3, 0, "Cyberpunk", "Witcher 3", "God of War");
// games2.splice(2, 2);

// let lastFiveGames = games2.slice(-5);
// let allGames = games2.concat(popularGames);
// let flatGameTypes = gameTypes.flat();
// let replacedGames = games2.toSpliced(0, 1, "Overwatch", "Fall Guys");

// console.log("9)", games2);
// console.log(lastFiveGames);
// console.log(allGames);
// console.log(flatGameTypes);
// console.log(replacedGames);

// //////////////////////////

// let flights = ["Tbilisi", "Paris", "Berlin", "Rome", "Madrid", "Tokyo"];
// let additionalFlights = ["Dubai", "London", "Istanbul"];
// let flightGroups = [
//     ["New York", "Chicago"],
//     ["Seoul", "Bangkok"],
//     ["Vienna", "Prague"]
// ];

// flights.unshift("Athens", "Warsaw", "Prague");
// flights.shift();
// flights.pop();
// flights.push("Dubai", "London");
// flights.splice(3, 0, "Istanbul", "Vienna");
// flights.splice(5, 2);

// let firstFiveFlights = flights.slice(0, 5);
// let allFlights = flights.concat(additionalFlights);
// let flatFlightGroups = flightGroups.flat();
// let newFlights = flights.toSpliced(2, 2, "New York", "Seoul", "Bangkok");

// console.log("10)", flights);
// console.log(firstFiveFlights);
// console.log(allFlights);
// console.log(flatFlightGroups);
// console.log(newFlights);

// console.log(flights.length, firstFiveFlights.length, allFlights.length, flatFlightGroups.length, newFlights.length);

// console.log(Array.isArray(flights), Array.isArray(firstFiveFlights), Array.isArray(allFlights), Array.isArray(flatFlightGroups), Array.isArray(newFlights));
