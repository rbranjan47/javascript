// Enforces stricter parsing and error handling the code at runtime
// Strict mode makes it easier to write "secure" JavaScript.
// Strict mode changes previously accepted "bad syntax" into real errors.
// Strict mode fixes mistakes that make it difficult for JavaScript engines to perform optimizations: 
// strict mode code can sometimes be made to run faster than identical code that's not strict mode.


'use strict';
let counter;
function catchTheProblem() {
  for (counter = 1; counter <= 10; counter++) {
    console.log(`counter is not defined ${counter}`);
  }
}

catchTheProblem();

let hasDriverLicense = false;
const passTest = true;

if (passTest) hasDriverLicense = true;
if (hasDriverLicense) console.log('Drive, Enjoy!');
