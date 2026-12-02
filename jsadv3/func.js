// Create a global variable called globalCount
let globalCount = 10;



// Create a function that demonstrates local scope
function localScope() {
    let localCount = 5;

    console.log("Global count:", globalCount);
    console.log("Local count:", localCount);
}

localScope();



// Create a function that tries to modify both variables
function modifyVariables() {
    globalCount = 20; // Changes the global variable

    let localCount = 15; // Creates a local variable

    console.log("Modified global count:", globalCount);
    console.log("Local count inside function:", localCount);
}

modifyVariables();

console.log("Global count outside function:", globalCount);



// Create a Student constructor function
function Student(name, age, course) {
    this.name = name;
    this.age = age;
    this.course = course;
}



// Create several student instances
let student1 = new Student("Ahmed", 20, "JavaScript");
let student2 = new Student("Sarah", 22, "Web Development");
let student3 = new Student("John", 19, "Computer Science");

console.log(student1);
console.log(student2);
console.log(student3);



// Create an object literal with nested properties
let school = {
    name: "Cape Town College",
    location: {
        city: "Cape Town",
        country: "South Africa"
    },
    students: {
        total: 150,
        enrolled: true
    }
};

console.log(school);
console.log(school.location.city);
console.log(school.students.total);