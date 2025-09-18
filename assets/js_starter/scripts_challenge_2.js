// Challenge 2 Starter
const userObject = {
    firstName: "John",
    lastName: "Doe",
    age: 30,
    isStudent: false,
    address: {
        street: "123 Main St",
        city: "Anytown",
        zipCode: "12345"
    },
    skills: ["JavaScript", "HTML", "CSS"],
    socialProfiles: {
        twitter: "@johndoe",
        linkedIn: "linkedin.com/in/johndoe"
    },
    isEmployed: true,
};

// Deep clone the complexObject three times using the spread operator for shallow cloning
function deepClone(userObject) {
    return JSON.parse(JSON.stringify(userObject));
}
const clone1 = deepClone(userObject);
const clone2 = deepClone(userObject);
const clone3 = deepClone(userObject);

// Store the cloned objects in an array
let cloneArray = [clone1, clone2, clone3];
clone1.age = 10;
clone2.age = 20;

// Sort the array of cloned objects based on the 'age' property in ascending order
cloneArray.sort((a, b) => a.age - b.age);

// Log the sorted array to the console
console.table(cloneArray);

