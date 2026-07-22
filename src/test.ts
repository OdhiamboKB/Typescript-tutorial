console.log('Testing our first TypeScript file');
let name: string = 'Stephen';
name = 'Kelvin';
console.log(name.toUpperCase());

let scores: number[] = [85, 90, 95];
scores.push(100);
console.log(scores.length);

let booleanArray: Array<boolean> = [true, false, true];
console.log(booleanArray.length);

let message = 'hello, typescript';
console.log(message.toUpperCase());

let count = 42;
console.log(count + 8);

let numbers = [1, 2, 3, 4, 5];
console.log(numbers.length);



let value: string | number;
value = "Hello"; 
console.log(value.toUpperCase());
value = 42;
console.log(value + 8);

function printId(id: string | number): void{
    console.log(`Your ID is: ${id}`);
}
printId(101);
printId("abc123");
printId(true);

type ID = string | number;

function getUser(id: ID): void {
  console.log(`Fetching user with ID: ${id}`);
}
getUser(12345);
getUser("user123");
getUser(true);

// Any Type
let mixedArray: any[] = [1, "apple", true];
console.log(mixedArray[0]);
console.log(mixedArray[1].toUpperCase());
console.log(mixedArray[2]);

function combineValues(value: number): number {
  let anotherValue: number = 10;

  return value + anotherValue;
}

const result = combineValues(5);

// unknown Type as safer alternative to any 
function processValue(input: unknown): string {
  if (typeof input === 'string') {
    return `The value is a string: ${input}`;
  } else if (typeof input === 'number') {
    return `The value is a number: ${input}`;
  } else {
    return 'The value is of an unknown type';
  }
}

console.log(processValue('Hello, TypeScript!')); // The value is a string: Hello, TypeScript!
console.log(processValue(42)); // The value is a number: 42
console.log(processValue(true)); // The value is of an unknown type

// Objects in Typescript
let car = { car: 'Toyota', brand: 2024 };
console.log(car);

// Explicit Object Type
let carOne: { car: string; brand: number } = { car: 'Evil Spirit', brand: 2025 };
console.log(carOne);

//Objects and Arrays
let tomato = { name: 'Tomato', price: 2 };
let potato = { name: 'Potato', price: 1 };
let carrot = { name: 'Carrot' };



// Handling Optional Default in Typescript
function calculateFinalScore(baseScore: number, deductions: number = 0): number {
  return baseScore - deductions;
}

let scoreWithDeductions = calculateFinalScore(50, 10); // 40
let scoreWithoutDeductions = calculateFinalScore(50)

//Rest Parameters
function joinWords(...words: string[]): string {
  return words.join(" ");
}

let sentence = joinWords("TypeScript", "makes", "coding", "fun");
console.log(sentence);

//Rest Parameters with Numbers
function sumNumbers(...numbers: number[]): number {
  return numbers.reduce((total, num) => total + num, 0);
}

let total = sumNumbers(10, 20, 30);
console.log(total);

function mergeArrays(...arrays: number[][]): number[] {
  return arrays.flat();
}

let combined = mergeArrays([1, 2], [3, 4], [5, 6]);
console.log(combined);

function example(a: string, ...others: number[]): void {
  console.log(a, others);
}

// Objects as Parameters in Typescript
//Using Objects with specific Properties
function createEmployee({ id }: { id: number }): { id: number; isActive: boolean } {
  return { id, isActive: id % 2 === 0 };
}

const firstEmployee = createEmployee({ id: 1 });
console.log(firstEmployee); 

const secondEmployee = createEmployee({ id: 2 });
console.log(secondEmployee);

//Intersection Types in Typescript
type User = {
  name: string;
  age: number;
};

type Address = {
  city: string;
  country: string;
};

type UserWithAddress = User & Address;

function getUserDetails(user: UserWithAddress): string {
  return `${user.name} (${user.age} years old), lives in ${user.city}, ${user.country}`;
}

const user: UserWithAddress = {
  name: "Alice",
  age: 30,
  city: "New York",
  country: "USA"
};

console.log(getUserDetails(user));

//Interfaces in Typescript
// Interface is an abstract type that defines a contract for the shape of an object. 
// It can be used to define the structure of objects, classes, and functions.

//Enums
//Is a way to define a set of named constants.
enum Status {
  Pending,   // 0
  InProgress, // 1
  Completed,  // 2
}

console.log(Status.Pending);   
console.log(Status.Completed);