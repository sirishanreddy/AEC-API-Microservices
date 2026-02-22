// Question 5

let students = ["Asha", "Rahul", "Priya", "Kiran", "Neha"];

// 1. Add new student
students.push("Ravi");

// 2. Remove one student
students.splice(2, 1); // removes Priya

// 3. Display all students
for (let i = 0; i < students.length; i++) {
    console.log(students[i]);
}