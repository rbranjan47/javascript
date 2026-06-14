// Class in JavaScript
// A class is a blueprint for creating objects with pre-defined properties and methods.
// Classes allow you to define the structure and behavior of objects in a reusable way.

// Class Declaration
class Person {
  constructor(firstName, lastName, age) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
  }

  // Instance method
  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  }

  // Getter for a derived property
  get fullName() {
    return this.getFullName();
  }

  // Setter to update first and last name together
  set fullName(name) {
    const [firstName, lastName] = name.split(' ');
    this.firstName = firstName || this.firstName;
    this.lastName = lastName || this.lastName;
  }
}

// Export classes and helper methods from this module
export { Person, Employee, Manager, BankAccount };
export const createPerson = (firstName, lastName, age) => new Person(firstName, lastName, age);
export const createEmployee = (firstName, lastName, age, jobTitle) => new Employee(firstName, lastName, age, jobTitle);
export const createManager = (firstName, lastName, age, jobTitle, teamSize) => new Manager(firstName, lastName, age, jobTitle, teamSize);
export const personToObject = (person) => ({
  fullName: person.fullName,
  age: person.age,
  firstName: person.firstName,
  lastName: person.lastName,
});
export const employeeInfo = (employee) => ({
  fullName: employee.getFullName(),
  jobTitle: employee.jobTitle,
  age: employee.age,
});

// Class Expression
// A class expression is another way to define a class and can be anonymous or named.
export const Animal = class {
  constructor(name, species) {
    this.name = name;
    this.species = species;
  }

  getInfo() {
    return `${this.name} is a ${this.species}.`;
  }
};

// Inheritance in JavaScript
// A child class can extend a parent class and reuse or override its behavior.
class Employee extends Person {
  constructor(firstName, lastName, age, jobTitle) {
    super(firstName, lastName, age); // Call the parent class constructor
    this.jobTitle = jobTitle;
  }

  getJobInfo() {
    return `${this.getFullName()} is a ${this.jobTitle}.`;
  }
}

const employee1 = new Employee('Jane', 'Smith', 28, 'Software Engineer');
console.log(employee1.getJobInfo()); // Output: Jane Smith is a Software Engineer.

// Method overriding with super
class Manager extends Employee {
  constructor(firstName, lastName, age, jobTitle, teamSize) {
    super(firstName, lastName, age, jobTitle);
    this.teamSize = teamSize;
  }

  getJobInfo() {
    return `${super.getJobInfo()} They manage a team of ${this.teamSize}.`;
  }
}

const manager1 = new Manager('Mia', 'Brown', 35, 'Engineering Manager', 7);
console.log(manager1.getJobInfo());
// Output: Mia Brown is a Engineering Manager. They manage a team of 7.

// Private fields and methods
// Private fields start with # and are only accessible inside the class body.
class BankAccount {
  #balance;

  constructor(owner, initialBalance = 0) {
    this.owner = owner;
    this.#balance = initialBalance;
  }

  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
    }
  }

  withdraw(amount) {
    if (amount > 0 && amount <= this.#balance) {
      this.#balance -= amount;
    }
  }

  getBalance() {
    return this.#balance;
  }
}

const account = new BankAccount('Dave', 100);
account.deposit(50);
account.withdraw(20);
console.log(account.getBalance()); // Output: 130

// Static Methods and Properties
// Static members belong to the class itself, not to instances.
class MathUtils {
  static description = 'Utility methods for arithmetic operations.';

  static add(a, b) {
    return a + b;
  }

  static subtract(a, b) {
    return a - b;
  }
}

console.log(MathUtils.description); // Output: Utility methods for arithmetic operations.
console.log(MathUtils.add(5, 3)); // Output: 8
console.log(MathUtils.subtract(10, 4)); // Output: 6

// Summary:
// - Classes define objects with properties and behaviors.
// - Constructors initialize new instances.
// - Instance methods run for object instances.
// - Static methods run on the class itself.
// - Inheritance allows one class to reuse and extend another.
// - Getters and setters help manage derived or computed properties.
// - Private fields keep internal data hidden from outside code.  
