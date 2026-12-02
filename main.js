const numbersArr = [1, 4, 7, 11, 25];

numbersArr.push(5);
console.log(numbersArr);

numbersArr.shift();
console.log(numbersArr);

const evenNumbers = numbersArr.filter(num => num % 2 === 0);
console.log(evenNumbers);

const multiplied = numbersArr.map(num => num * 5);
console.log(multiplied);

const average = numbersArr.reduce((sum, num) => sum + num, 0) / numbersArr.length;
console.log(average);

numbersArr.sort((a, b) => a - b);
console.log(numbersArr);

const favorites = [
  { name: "Taylor Swift", age: 36, role: "singer" },
  { name: "Leonardo DiCaprio", age: 52, role: "actor" },
  { name: "Cristiano Ronaldo", age: 41, role: "footballer" },
  { name: "Lionel Messi", age: 39, role: "footballer" },
  { name: "Zendaya", age: 30, role: "actress" },
  { name: "Elon Musk", age: 55, role: "businessman" },
  { name: "Billie Eilish", age: 24, role: "singer" },
  { name: "Tom Holland", age: 30, role: "actor" },
  { name: "Lamine Yamal", age: 19, role: "footballer" },
  { name: "Keanu Reeves", age: 62, role: "actor" }
];

favorites.forEach(person => {
    console.log(person.name);
})

const favoriteDescriptions = favorites.map(person => {
    return person.name + " is a " + person.role;
})

console.log(favoriteDescriptions);

const oldest = favorites.reduce((max, person) => person.age > max.age ? person : max);
const youngest = favorites.reduce((min, person) => person.age < min.age ? person : min);
console.log("Самый старший:", oldest.name, oldest.age);
console.log("Самый младший:", youngest.name, youngest.age);
console.log("Разница в возрасте:", oldest.age - youngest.age);

const hasMinor = favorites.some(person => person.age < 18);
console.log("Есть ли несовершеннолетние?", hasMinor);

const olderThen20 = favorites.filter(person => person.age > 20);
console.log("Старше 20 лет:", olderThen20);
