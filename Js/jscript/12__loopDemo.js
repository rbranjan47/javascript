// >>>>>>>>>>>>>>>>>>>>>>>>>> LOOP <<<<<<<<<<<<<<<<<<<<<<<<<

// Repeating the same console log 10 times using a loop
// for (let i = 0; i < 10; i++) {
//   console.log('Hello World, JavaScript!');
// }

// For loop: runs code repeatedly until a condition becomes false.
/* Different kinds of loops:
   > for
   > while
   > do while
   > for in
   > for of
*/
for (let a = 0; a <= 5; a++) {
  console.log('Hello World, JavaScript! Using loop');
}

const type = [];
const values = [1995, 1996, 1997, 1998, 1999, 2000, 'Years Count', true];
for (let i = 0; i < values.length; i++) {
  console.log(values[i]);
  type[i] = typeof values[i];
}
console.log('Types array:', type);

const ages = [];
const valuesAge = [1995, 1996, 1997, 1998, 1999, 2000];
for (let i = 0; i < valuesAge.length; i++) {
  ages.push(2024 - valuesAge[i]);
}
console.log('Ages array:', ages);

/*---------------- CONTINUE & BREAK ----------------*/
// continue: skips the current iteration and moves to the next one.
// break: stops the loop completely.

// Continue
for (let x = 0; x < valuesAge.length; x++) {
  if (typeof valuesAge[x] !== 'number') continue;
  console.log('Number value:', valuesAge[x]);
}

// Break 
for (let x = 0; x < valuesAge.length; x++) {
  if (typeof valuesAge[x] !== 'number') break;
  console.log('Number value:', valuesAge[x]);
}


// Reverse loop or Decrement loop or Backward loop: Looping from last index to first index
// Example- 
for (let a = valuesAge.length - 1; a >= 0; a--) {
  console.log(`decrement value at ${a}: ${valuesAge[a]}`);
}

// Nested loop: loop inside another loop
for (let exercise = 1; exercise <= 4; exercise++) {
  console.log(`------ Starting outer loop exercise: ${exercise}`);
  for (let practice = 1; practice <= 6; practice++) {
    console.log(`Inner loop: ${practice}`);
  }
}

// WHILE LOOP: runs code repeatedly until a condition becomes false.
// THIS IS DIFFERENT FROM FOR LOOP, because in for loop we know how many times we want to run the loop, 
// But in while loop we don't know how many times we want to run the loop, it depends on the condition.

let whileCheck = 1;
while (whileCheck <= 5) {
  console.log(`while checked at ${whileCheck}`);
  whileCheck++;
}

// for...in loop: used to iterate over object properties.
const marksClass = {
  Thomas: 24,
  Corbin: 25,
  John: 31,
  Scott: 35,
  Nick: 45,
  Damitra: 33,
};

for (let a in marksClass) {
  console.log('Marks of ' + a + ' are: ' + marksClass[a]);
}

// for...of loop: used to iterate arrays, strings, maps, and sets.
const arrayPoint = [10, 20, 30, 40, 50, 60];
for (let b of arrayPoint) {
  console.log('Array value:', b);
}

const nameIterate = 'Name in Iterate!';
for (let c of nameIterate) {
  console.log('Character:', c);
}
