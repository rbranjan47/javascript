// >>>>>>>>>>>>>>>>>>>>>>>>>> ARRAY <<<<<<<<<<<<<<<<<<<<<<<<<
// Arrays are special variables used to store multiple values in a single variable.
// They are indexed from 0, and each value is called an element.

'use strict';

const names = ['Corbin', 'Scott', 'John', 'Thomas', 'Damitra'];
console.log('Initial array:', names);

// Access an element using its index.
console.log('Third name:', names[2]);

// Array length gives the total number of elements.
console.log('Array length:', names.length);

// Arrays declared with const can still be modified because the array itself is mutable.
names[3] = 'David';
console.log('Updated array after replacing element:', names);

// Add a new element at the end of the array.
names[names.length] = 'thomas';
console.log('Array after adding a new value:', names);

const values = [1995, 1996, 1997, 1998, 1999, 2000];
function calcAge1(years) {
  return 2023 - years;
}

console.log('Age 1:', calcAge1(values[0]));
console.log('Age 2:', calcAge1(values[1]));
console.log('Age 3:', calcAge1(values[2]));
console.log('Age 4:', calcAge1(values[3]));
console.log('Age 5:', calcAge1(values[4]));
console.log('Age 6:', calcAge1(values[5]));
console.log('Age 7:', calcAge1(values[6])); // NaN because the index is out of range.

/*----------- Common Array Operations -----------*/
// push() -> add one or more elements to the end of the array.
names.push('Nick');
console.log('After push:', names);

values.push(2001);
console.log('Values after push:', values);

// unshift() -> add one or more elements to the beginning of the array.
names.unshift('Mary');
names.unshift('Alex');
names.unshift('Sam');
names.unshift('Rabi');
names.unshift('Ranjan');
names.unshift('Kumar');
console.log('After unshift:', names);

// pop() -> remove the last element.
names.pop(); // removes 'Nick'
names.pop(); // removes 'thomas'
names.pop(); // removes 'Damitra'
console.log('After pop:', names);

// shift() -> remove the first element.
names.shift();
console.log('After shift:', names);

// indexOf() -> find the position of an element. Returns -1 if not found.
console.log('Index of thomas:', names.indexOf('thomas'));

// includes() -> checks whether an element exists in the array.
const includesNames1 = names.includes('Damitra');
console.log('Does the array include Damitra?', includesNames1);

const includesNames2 = names.includes('Nick');
console.log('Does the array include Nick?', includesNames2);

// toString() -> converts the full array into a comma-separated string.
const namesString = names.toString();
console.log('Array as string:', namesString);

// sort() -> sorts the array in place.
const valuesSorting = values.sort(); // By default, JS sorts as strings.
console.log('Ascending order:', valuesSorting);

const valueReverseSorting = values.sort().reverse();
console.log('Descending order:', valueReverseSorting);

//Iterations

let calculatedAge = '';

function calcAge2(actualValue, value, array) {
  calculatedAge += actualValue + '<br>';
}
console.log(values.forEach(calcAge2));

/* >>>>>>>>>>>>>>>>>>>>>>>>> IMPORTANT ARRAY CONCEPTS <<<<<<<<<<<<<<<<<<<<<<<<<
  -- Basic methods: push, pop, shift, unshift
  -- Searching methods: indexOf, includes, find, findIndex
  -- Transforming methods: map, filter, reduce
  -- Utility methods: slice, splice, concat, join, reverse
  -- Newer methods: at, toSorted, toReversed, toSpliced, flat, flatMap
*/

// >>>>> slice(startIndex, endIndex) method
// Definition: returns a new array containing selected elements without changing the original array.
// Note: the end index is not included in the result.
let arr01 = ['a', 'e', 'i', 'o', 'u'];
console.log('Original arr01:', arr01);
console.log('slice(2):', arr01.slice(2));
console.log('slice(2, 4):', arr01.slice(2, 4));

// Shallow copy of an array: creates a new array but keeps the same references for nested objects.
console.log('Spread copy:', [...arr01]);
console.log('slice() copy:', arr01.slice());

// >>>>>>>>>>>>>>> splice(startIndex, deleteCount, item1, item2, ...) method
// Definition: changes the original array by removing/replacing elements.
// It returns an array of the removed items.
console.log('Before splice:', arr01);
console.log('splice(2):', arr01.splice(2));
console.log('After splice:', arr01);

// Reset arr01 for the next examples.
arr01 = ['a', 'e', 'i', 'o', 'u'];

// >>>>>>>>>>>>>>> reverse() method
// Definition: reverses the order of elements in the original array.
console.log('Before reverse:', arr01);
console.log('After reverse:', arr01.reverse());

// >>>>>>>>>>>>>>> concat() method
// Definition: combines two or more arrays and returns a new array.
const arr02 = ['q', 'u', 'e', 'r', 't', 'y'];
console.log('concat result:', arr01.concat(arr02));

// We can also combine arrays using the spread operator.
console.log('Spread merge:', [...arr01, ...arr02]);

// >>>>>>>>>>>>>>> join(separator) method
// Definition: converts the array into a string and inserts the provided separator between elements.
console.log('join with dash:', arr02.join('-'));

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////// >>>>>>>>>>>>>>> NEWER ARRAY METHODS <<<<<<<<<<<<<<< ////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// at(index) -> modern way to access a specific element, including negative indexes for the end of the array.
const arr03 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0, -1, -2, -3, -4, -5, -6, -7, -8, -9];
console.log('arr03[2]:', arr03[2]);
console.log('arr03.at(2):', arr03.at(2));
console.log('Last item using length - 1:', arr03[arr03.length - 1]);
console.log('Last item using slice:', arr03.slice(-1)[0]);
console.log('Last item using at(-1):', arr03.at(-1));

// >>>>>>>>>>>>>>> LOOPING ARRAY (forEach) <<<<<<<<<<<<<<<
// for...of is used to iterate over arrays, strings, maps and sets.
for (const numberItr of arr03) {
  if (numberItr > 5) {
    console.log(`Credited: ${numberItr}`);
  } else {
    console.log(`Debited: ${Math.abs(numberItr)}`);
  }
}

// forEach() executes a callback for each element in the array.
console.log('---------- For Each ----------');
arr03.forEach(function (numbers, i, originalArr) {
  if (numbers > 5) {
    console.log(`For each Credited: ${numbers} at position ${i} having length ${originalArr.length}`);
  } else {
    console.log(`For each Debited: ${Math.abs(numbers)} at position ${i} having length ${originalArr.length}`);
  }
});


// >>>>>>>>>>>>>>> DATA TRANSFORMATION (MAP, FILTER, & REDUCE) <<<<<<<<<<<<<<<
// These methods are used to transform arrays without mutating the original array.

// >>>>>> map() -> creates a new array by applying a function to every element.
// Definition: array.map(callback(currentValue, index, array)) returns a transformed result for each element.
const ruppeeToDollar = 83.40;
console.log('Original arr03:', arr03);

const mappedArr03 = arr03.map(function (num) {
  return num * ruppeeToDollar;
});
console.log('Mapped arr03:', mappedArr03);

const ruppeeToCanDollar = 60.888;
const mapped01Arr03 = arr03.map((num01) => num01 * ruppeeToCanDollar);
console.log('Mapped to Canadian dollars:', mapped01Arr03);

// access index and original array inside map()
const movement01arr03 = arr03.map((mov, i, originalArray) => {
  if (mov > 0) {
    console.log(`Movement: ${i + 1}: Credited: ${mov} in total ${originalArray.length}`);
  } else {
    console.log(`Movement: ${i + 1}: Debited: ${mov} in total ${originalArray.length}`);
  }
});

// Creating initials from a name.
const name01 = 'Rabi Ranjan Kumar';
const username = name01.toLowerCase().split(' ');
console.log('Username parts:', username);
const usernameFinal = username.map(function (firstLetter) {
  return firstLetter[0];
}).join('');
console.log('Username initials:', usernameFinal);

// >>>>>> filter() -> keeps only elements that pass a condition.
// Definition: array.filter(callback) returns a new array with matching elements.
const movement02arr03 = arr03.filter(function (mov) {
  return mov > 0;
});
console.log('Positive numbers:', movement02arr03);

const movement03arr03 = arr03.filter((mov) => mov < 0);
console.log('Negative numbers:', movement03arr03);

// >>>>>> reduce() -> reduces the array to a single value, such as sum, count, or object.
// Definition: array.reduce(callback(accumulator, currentValue, index, array), initialValue)
console.log('Reduce sum result:', arr03.reduce((accumulator, currentValue) => accumulator + currentValue, 0));

// Chaining map, filter and reduce together.
const movement05arr03_map_filter_reduceChanining = arr03.filter(mov => mov > 0)
  .map(mov => ruppeeToDollar * mov)
  .reduce((accumulator, mov) => accumulator + mov, 0);

console.log('Chained result:', movement05arr03_map_filter_reduceChanining);



//Coding Challenge - AVERAGE OF DATA1 & DATA2, USING ARROW FUNCTION
const data1 = [5, 2, 4, 1, 15, 8, 3];
const dataAvg = data1.reduce((acc, startValue) => acc + startValue, 0) / data1.length;
console.log(dataAvg);




/* >>>>>> find() - returns the first element that satisfies a condition.
   Definition: array.find(callback) returns the matching value, or undefined if none matches.
   It does not modify the original array.
*/
console.log('First value greater than 2 in data1:', data1.find(movData => movData > 2));

for (const x of data1) {
  if (x > 2) {
    console.log('Iterating over data1:', x);
    break;
  }
}

/*
  >>>>>> findIndex() - returns the index of the first matching element.
   Definition: array.findIndex(callback) returns the index, or -1 if no element matches.
*/
console.log('arr03 index of first number greater than 5:', arr03.findIndex(x => x > 5));

/* >>>>>> findLast() - returns the last element that satisfies a condition.
   Definition: array.findLast(callback) checks from the end of the array.
*/
console.log('Last number greater than 5 in arr03:', arr03.findLast(x => x > 5));

/*
  >>>>>> findLastIndex() - returns the index of the last matching element.
   Definition: array.findLastIndex(callback) checks from the end of the array.
*/
console.log('Index of last number greater than 5 in arr03:', arr03.findLastIndex(x => x > 5));


/*   >>>>>> SOME and EVERY methods <<<<<<
   - some() -> returns true if at least one element matches the condition.
   - every() -> returns true only if all elements match the condition.
   These are useful when checking conditions without writing a long loop.
*/

const someFunction01 = arr03.some(x => x > 10);
console.log('some(x > 10):', someFunction01);

const someFunction02 = arr03.some(x => x > 4);
console.log('some(x > 4):', someFunction02);

const someFunction03 = arr03.some(x => x < -10);
console.log('some(x < -10):', someFunction03);

const everyFunction01 = arr03.every(x => x > 0);
console.log('every(x > 0):', everyFunction01);

const everyFunction02 = arr03.every(x => x > -10);
console.log('every(x > -10):', everyFunction02);

const everyFunction03 = arr03.every(function (x) { return x > -20; });
console.log('every(x > -20):', everyFunction03);

// filter() again shows a practical example of selecting values.
console.log('Positive values with filter:', arr03.filter(x => x > 0));

/* >>>>>> FLAT and FLATMAP methods <<<<<
   - flat() -> removes nested array levels and creates a new flattened array.
   - flatMap() -> first maps each element and then flattens the result one level.
*/
const arr04 = [1, 2, 3, 4, [5, 6, 7, [8, 9, 10], 11], 12];
console.log('flat(2):', arr04.flat(2));

// Use Infinity to flatten all nested levels.
const arr04Flats = arr04.flat(Infinity);
console.log('flat(Infinity):', arr04Flats);

/* flatMap example:
   array.flatMap(callback) performs map() and then flat() in one step.
*/


//CODING CHALLENGE
/*
1. Store the Average weight and height of dog breed - HUSKY in huskyWeight and huskyHieght
2. Find the name of the only breed that line both 'Running' and 'Fetching' (in dogBothActivities)
3. Create an array 'uniqueActivities' of all the actvities of the dog breeds
4. Many dog breed like to Swimming. What other activities they do
5. Do all the breeds of average weight of 18 or more. Log to the console true or false
6. Are there ay Active breeds? Active --> More than 3 activity
7. Sum of all averageWeight and averageHeight
*/
const dogBreeds = [
  {
    breed: "Labrador Retriever",
    averageWeight: "25",
    averageHeight: "55",
    activities: ["Swimming", "Fetching", "Hiking"]
  },
  {
    breed: "German Shepherd",
    averageWeight: "22",
    averageHeight: "55",
    activities: ["Herding", "Guarding", "Obedience Training"]
  },
  {
    breed: "Golden Retriever",
    averageWeight: "25",
    averageHeight: "51",
    activities: ["Playing Fetch", "Therapy Work", "Swimming"]
  },
  {
    breed: "Bulldog",
    averageWeight: "18",
    averageHeight: "31",
    activities: ["Relaxing", "Walking", "Socializing"]
  },
  {
    breed: "Poodle",
    averageWeight: "20",
    averageHeight: "38",
    activities: ["Agility Training", "Obedience Training", "Retrieving"]
  },
  {
    breed: "Beagle",
    averageWeight: "9",
    averageHeight: "33",
    activities: ["Tracking", "Hunting", "Playing"]
  },
  {
    breed: "Rottweiler",
    averageWeight: "35",
    averageHeight: "56",
    activities: ["Guarding", "Agility Training", "Hiking", "Fetching"]
  },
  {
    breed: "Siberian Husky",
    averageWeight: "16",
    averageHeight: "50",
    activities: ["Sledding", "Running", "Playing"]
  },
  {
    breed: "Dachshund",
    averageWeight: "7",
    averageHeight: "20",
    activities: ["Digging", "Chasing", "Cuddling"]
  },
  {
    breed: "Boxer",
    averageWeight: "25",
    averageHeight: "53",
    activities: ["Running", "Fetching", "Guarding"]
  }
];


//Solution - 1. Store the Average weight and height of dog breed - HUSKY in huskyWeight and huskyHieght
const dogActivitiesArray01 = [];
for (let a in dogBreeds) {
  dogActivitiesArray01.push(dogBreeds[a].breed + ": " + dogBreeds[a].averageHeight);
}

console.log(dogActivitiesArray01.flat(Infinity));

//or
const allActivities = dogBreeds.flatMap(breed => breed.activities);
console.log(allActivities);



//solution - 2. Find the name of the only breed that line both 'Running' and 'Fetching' (in dogBothActivities)
const dogBothActivities = dogBreeds.find(breeds => breeds.activities.includes("Running") && breeds.activities.includes("Fetching"));


console.log(dogBothActivities);



//solution - 3. Create an array 'uniqueActivities' of all the actvities of the dog breeds
const uniqueActivities = new Set(allActivities);

console.log(Array.from(uniqueActivities));


//solution - 4. Many dog breed like to Swimming. What other activities they do
const otherThanSwimming = dogBreeds.filter(breed => breed.activities.includes("Swimming"));
console.log(otherThanSwimming);

//solution - 5. Do all the breeds of average weight of 18 or more. Log to the console true or false
const areAverageWeight = dogBreeds.every(breed => breed.averageWeight >= 18);
console.log(areAverageWeight);

//solution - 6. Are there ay Active breeds? Active --> More than 3 activity
const areActiveBreeds = dogBreeds.some(breed => breed.activities.length > 3);
console.log(areActiveBreeds);

//solution - 7. Sum of all averageWeight and averageHeight
const sumAverageWeight = dogBreeds.reduce((acc, breed) => acc + Number(breed.averageWeight), 0);
console.log("Average Weight: " + sumAverageWeight);

const sumAverageHeight = dogBreeds.reduce((acc, breed) => acc + Number(breed.averageHeight), 0);
console.log("Average Height: " + sumAverageHeight);



// >>>>>> SORT - return a new Array after sorting it based on Functions
console.log(arr03);

const sortedArray = arr03.sort(); //so sorting is mutating the Array i.e., it is changing the Array

console.log(sortedArray); //  [-1, -2, -3, -4, -5, -6, -7, -8, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
//Result is not proper sorted, so we have to create function in it
const sortedArrayFunction = arr03.sort((a, b) =>
  //{ if(a >b ) return 1;
  //if(a < b) return -1;  }
  a - b
);
console.log(sortedArrayFunction);


// >>>>>> >>>>>> >>>>>> >>>>>> ARRAY GROUPING <<<<<< <<<<<< <<<<<< <<<<<<
// - Grouping element to organize or process data.
const groupedArray = Object.groupBy(arr03, x => x > 1 ? "Wild Robot" : " Wall E");
console.log(groupedArray);
/*result: 
Wall E: Array of 10: -9, -8, -7, -6, -5, -4, -3, -2, -1, 0, 1
Wild Robot: Array of 8 : 2, 3, 4, 5, 6, 7, 8, 9
*/

const arr05Names = ['John', 'Scott', 'Corbin', 'Thomas', 'Damitra', 'Nick', 'Mary', 'Alex', 'Sam'];
console.log(Object.groupBy(arr05Names, x => x.length > 5 ? "Long Names: " : "Short Names: "));
/*result: 
Long Names: Array of 3: ['Corbin', 'Thomas', 'Damitra']
Short Names: Array of 6:  ['John', 'Scott', 'Nick', 'Mary', 'Alex', 'Sam']
*/


// >>>>>> >>>>>> >>>>>> >>>>>> MORE WAYS OF CREATING & FILLING ARRAY <<<<<< <<<<<< <<<<<< <<<<<<
/*
Till now we have created Array like this
  const array01 = [1,2,3,,4,5,6,7,8,9];

  or 
  console.log(new Array(1,2,3,4,5,6,7,8,9));

  But we can create in this way also.
*/

const array001 = new Array(10);
console.log(array001); //It will create EMPTY array of size 10

/* >>>>> >>>>> >>>>> >>>>> FILL method <<<<< <<<<< <<<<< <<<<<

Syntax: array.fill(number_to_fill_in_array);  ex. array.fill(2) then all element will be updated by 2

        array.fill(number_to_fill_in_array, from_what_index)  ex. array.fill(3, 4)

        array.fill(number_to_fill_in_array, from_what_index, upto_what_index)  ex. array.fill(3, 4, 6)
                - so, from 3rd index to 6th index, it will fill 4 to all
*/

array001.fill(2, 3, 6);
console.log(array001);  // [empty × 3, 2,2, 2, empty × 4]

/* >>>>> >>>>> >>>>> >>>>> FROM method <<<<< <<<<< <<<<< <<<<<
*/

const array002FromMethod = Array.from({ length: 10 }, () => 1);
console.log(array002FromMethod); //[1, 1, 1, 1, 1, 1, 1, 1, 1, 1]

const array003FromMethod = Array.from({ length: 10 }, (_, i) => i + 1);
//_ is placeholder for the unused value and i is the Index 
console.log(array003FromMethod); //1, 2, 3, 4, 5, 6, 7, 8, 9, 10] taking current index and adding 1



// >>>>>> >>>>>> >>>>>> >>>>>> toREVERSED, toSORTED, AND toSPLICE <<<<<< <<<<<< <<<<<< <<<<<<
/*
       >>>>>> Reverse method:
                   -- Reverse method is use to Reverse the array and return mutated array
                   -- Mutated array means changed the original Array, so it is destructive array
*/
console.log(array003FromMethod.reverse());
console.log(array003FromMethod); // till here, [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]


/* To resolve this method, we can use 
       >>>>>>  toReversed method
                   -- Reverse method is use to Reverse the array and return un-mutated array
*/
console.log(array003FromMethod.toReversed()); //reversed without mutating [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
console.log(array003FromMethod); //unchouched, [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]

/* 
>>>>>>  splice method
            -- return mutated array from given (fristIndex) to (givenLastIndex)'s elements
*/

//console.log(array003FromMethod.splice(1, 4, 5)); //return removed element from 1st to 4th index i.e., [9, 8, 7, 6]
//console.log(array003FromMethod); //return remaining element in the array i.e. [10, 5, 5, 4, 3, 2, 1] after adding replaced element

/* 
>>>>>>  toSpliced method
            -- return un-mutated array from given (fristIndex) to (givenLastIndex - 1)'s elements
*/

console.log(array003FromMethod.toSpliced(1, 4, 5)); //return result array after removing given startIndex to endIndex elements with passed elements
console.log(array003FromMethod);

/* 
>>>>>>  toSorted method
            -- return un-mutated array 
*/
console.log(array003FromMethod); //10,9,8,7,6,5,4,3,2,1

//console.log(array003FromMethod.sort((a, b) => a - b)); //[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
//But it will mutate exisiting array

//To overcome, & not get mutated to existing array use-- toSorted method
console.log(array003FromMethod.toSorted((a, b) => a - b));//[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]


/* CODING CHALLENGE

Julia and Kate are still studying dogs. This time they are want to figure out if the dogs in their are eating 
too much or too little food.


- Formula for calculating recommended food portion:
 recommendedFood = weight ** 0.75 * 28. (The result in the grams of food, and the weight needs to be in KG)

 - Eating too much means the dog's current food portion is within a range of 10% above and below recommended
   portion (see hint)

   Tasks:
   1. Loop Over the array containing dog objects, and for each dog calculate the recommended food portion (recFood)
   and add it to the object as a new property. Do no create a new array, simply loop over the array

   2. Find Sarah's Dog and log to the console whether its eating too much or too little. 
     Hint: Some dogs have multiple users, so you first need to find Sarah in the owners array.
     
   3. Create an array containing all owners of dogs who eat too much (ownersTooMuch) and an array with all owners of
   dogs who eat little (ownersTooLittle)

   4. Log a string to the console for each array created in, like this
       "Matilda and Alice and Bob's dogs ear too much" and "Sarah and John and Michael's dogs eat too little!"

   5. Log to the console whether ANY of dogs are eating EXACTLY the amount of food that is recommended (just true or false) 

   6. Log to the console whether ALL of the dogs are eating an OKAY amount of food (Just true & false)

   7. Create an array containing the dogs that are eating an OKAY amount of food (try to reuse the conditions)

   8. Group the dogs into 3 arrays: "exact", "too_much", & "too_little", based on whether they are eating
      too much, or too little or exact.

   9. Group the dog by numbers of owners they have.

   10. Sort the dogs array by recommended food portion in an ascending order. Make sure to NOT mutate the original array.

   TEST DATA:
     const dogs = [
     {weight: 22, curFood: 250, Owners: ['Alice', 'Bob']}, 
     {weight: 8, curFood: 200, Owners: ['Matilda']}, 
     {weight: 13, curFood: 275, Owners: ['Sarah', 'John']}, 
     {weight: 18, curFood: 244, Owners: ['Joe']}, 
     {weight: 32, curFood: 340, Owners: ['Michael']},
     ];
*/

const dogs = [
  { weight: 22, curFood: 250, Owners: ['Alice', 'Bob'] },
  { weight: 8, curFood: 200, Owners: ['Matilda'] },
  { weight: 13, curFood: 275, Owners: ['Sarah', 'John'] },
  { weight: 18, curFood: 244, Owners: ['Joe'] },
  { weight: 32, curFood: 340, Owners: ['Michael'] },
];

//Question1- Loop Over the array containing dog objects, and for each dog calculate the recommended food portion (recFood)
//   and add it to the object as a new property. Do no create a new array, simply loop over the array
//recommendedFood = weight ** 0.75 * 28. (The result in the grams of food, and the weight needs to be in KG


dogs.forEach(function (dog) {
  dog.recFood = Math.round(dog.weight ** 0.75 * 28);
})
console.log(dogs);

/* After looping 
{weight: 22, curFood: 250, Owners: Array(2), recFood: 284} 
{weight: 8, curFood: 200, Owners: Array(1), recFood: 133} 
{weight: 13, curFood: 275, Owners: Array(2), recFood: 192} 
{weight: 18, curFood: 244, Owners: Array(1), recFood: 245}
{weight: 32, curFood: 340, Owners: Array(1), recFood: 377}
*/

//Question2- 2. Find Sarah's Dog and log to the console whether its eating too much or too little. 
// Hint: Some dogs have multiple users, so you first need to find Sarah in the owners array.

const isEatingTooMuchOrtooLittle = dogs.find(name => name.Owners.includes('Sarah'));
if (isEatingTooMuchOrtooLittle.curFood > isEatingTooMuchOrtooLittle.recFood) {
  console.log("Eating much food, 😒");
} else {
  console.log("Eating less food, 😖");
}


//Question3-  3. Create an array containing all owners of dogs who eat too much (ownersTooMuch) and an array with all owners of
// dogs who eat little (ownersTooLittle)
const ownersTooMuch = [];
const ownersTooLittle = [];
dogs.reduce((acc, dog) => {
  if (dog.curFood > dog.recFood) {
    ownersTooMuch.push(dog.Owners);
  } else {
    ownersTooLittle.push(dog.Owners);
  }
}, 0)

console.log(ownersTooMuch);
console.log(ownersTooLittle);


//Question4- 4. Log a string to the console for each array created in, like this
// "Matilda and Alice and Bob's dogs eat too much" and "Sarah and John and Michael's dogs eat too little!"

console.log(`${ownersTooMuch.join(' and ')}'s dog eat more!`);
console.log(`${ownersTooLittle.join(' and ')}'s dog eat less!`);

//Question5-  5. Log to the console whether ANY of dogs are eating EXACTLY the amount of food that is recommended (just true or false) 

console.log(dogs.some(dog => dog.curFood == dog.recFood));

//Question5-  5. Log to the console whether ANY of dogs are eating EXACTLY the amount of food that is recommended (just true or false) 

console.log(dogs.every(dog => dog.curFood == dog.recFood));

//Question6- 6. Log to the console whether ALL of the dogs are eating an OKAY amount of food (Just true & false)

console.log(dogs.every(dog => dog.curFood > dog.recFood));

console.log(dogs.some(dog => dog.curFood > dog.recFood));

//Question7- 7. Create an array containing the dogs that are eating an OKAY amount of food (try to reuse the conditions)
const eatOkay = [];
dogs.filter(dog => dog.curFood > dog.recFood)
  .forEach(owner => eatOkay.push(owner.Owners));
console.log(eatOkay.flat(Infinity));

//Question8-  8. Group the dogs into 3 arrays: "exact", "too_much", & "too_little", based on whether they are eating
//too much, or too little or exact.

const dogsGroupByEating = Object.groupBy(dogs, dogEatCheck => {
  if (dogEatCheck.curFood > dogEatCheck.recFood) {
    return "too_much";
  } else if (dogEatCheck.curFood < dogEatCheck.recFood) {
    return "too_little";
  } else {
    return 'exact';
  }
}
);

console.log(dogsGroupByEating);

//Question9-  9. Group the dog by numbers of owners they have.

const dogsGroupByOwners = Object.groupBy(dogs, dogOwnerCheck => {
  if(dogOwnerCheck.Owners.length == 1){
    return "Single_Owner";
  } else{
    return "More_Owner";
  }
});

console.log(dogsGroupByOwners);

//Question10- 10. Sort the dogs array by recommended food portion in an ascending order. Make sure to NOT mutate the original array.
const dogSorted = dogs.toSorted((a, b)=> a.recFood - b.recFood);
console.log(dogSorted);