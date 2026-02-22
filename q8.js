// Question 8

let userObj = {
    name: "Sirisha",
    age: 20,
    city: "Bangalore"
};

// Convert to JSON string
let jsonString = JSON.stringify(userObj);
console.log("JSON String:", jsonString);

// Convert back to object
let parsedObj = JSON.parse(jsonString);

// Display one property
console.log("Name:", parsedObj.name);