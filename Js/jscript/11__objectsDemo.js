/*
All JavaScript values are objects except for primitive values.
Primitive values:
  string
  number
  boolean
  null
  undefined
  symbol
  bigint

Non-primitive values include:
  arrays
  objects
  functions
  dates
  regex
  math
*/

// Main difference between ARRAY and OBJECT is that, 
// In ARRAY order matters when we access values by index, 
// but in OBJECT order does not matter when we access values by property name.


// Helper function to build a simple person object without importing another file.
function createPerson(firstName, lastName, age) {
  return {
    firstName,
    lastName,
    age,
    getFullName() {
      return `${this.firstName} ${this.lastName}`;
    },
  };
}

function personToObject(person) {
  return {
    fullName: person.getFullName(),
    firstName: person.firstName,
    lastName: person.lastName,
    age: person.age,
  };
}

// Array: order matters when we access values by index.
const personArray = [
  'John Tan',
  'Resman',
  'Software Developer',
  'c#',
  ['corbin', 'damitra', 'scott'],
  25,
];

// Object: order does not matter when we access values by property name.
const personObjects = {
  title: 'Mr',
  firstname: 'John Tan',
  project: 'Resman',
  Profile: 'Software Developer',
  language: 'c#',
  leads: ['corbin', 'damitra', 'scott'],
  Age: 25,
};

console.log('Array example:', personArray);
console.log('Object example:', personObjects);

console.log('Object property access:', personObjects.firstname);
console.log('Object bracket access:', personObjects['firstname']);

const nameKey = 'name';
console.log('Computed property access:', personObjects['first' + nameKey]);

// Example: build a person object using a helper function.
const importedPerson = createPerson('Anna', 'Lee', 22);
const importedPersonObj = personToObject(importedPerson);
console.log('Imported person object:', importedPersonObj);

/*----------------- Object methods -----------------*/
/*
this keyword refers to:
  - object method => the object itself
  - normal function => global object (or undefined in strict mode)
  - event handler => the element that triggered the event
*/

const years = {
  firstYear: 1990,
  secondYear: 1991,
  thirdYear: 1992,
  fourthYear: 1994,
  fifthYear: 1995,
  birthChild: ['Rohit', 'Kohli', 'Pujara', 'Bumrah'],

  calculateAge: function () {
    console.log(this);
    return 2023 - this.firstYear;
  },

  calculateAgeNext: function () {
    this.age = 2024 - this.firstYear;
    return this.age;
  },

  summaryIntro: function () {
    return `${this.birthChild[3]} is ${this.calculateAge()} years old, and next year he will be ${this.calculateAgeNext()} years old.`;
  },
};

console.log('Age calculation:', years.calculateAge());
console.log('Summary:', years.summaryIntro());

// Find first player name and print
// Using dot
//const first_player_name = years.birthChild[0];

// Alternate using bracket
const first_player_name = years['birthChild'].at(0);
console.log(first_player_name);


const mark = {
  fullName: 'Mark Miller',
  mass: 78,
  height: 1.69,
  calcBMI: function () {
    this.bmi = this.mass / (this.height * this.height);
    return this.bmi;
  },
};

const john = {
  fullName: 'John Smith',
  mass: 92,
  height: 1.95,
  calcBMI: function () {
    this.bmi = this.mass / (this.height * this.height);
    return this.bmi;
  },
};

mark.calcBMI();
john.calcBMI();

if (mark.bmi > john.bmi) {
  console.log(
    `${mark.fullName}'s BMI (${mark.calcBMI()}) is higher than ${john.fullName}'s (${john.calcBMI()})!`
  );
} else if (john.bmi > mark.bmi) {
  console.log(
    `${john.fullName}'s BMI (${john.calcBMI()}) is higher than ${mark.fullName}'s (${mark.calcBMI()})!`
  );
} else {
  console.log(`Both ${mark.fullName} and ${john.fullName} have the same BMI.`);
}
