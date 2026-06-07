// task 1 : 

let marks = 75;
let result = marks >=35? "pass" : "fail";
console.log(result);

if(marks >= 90) 
    console.log("Grade A");
else if(marks >= 75)
    console.log("Grade B");
else if(marks >= 60)
    console.log("Grade C");
// task 2:

let salary = 25000;
console.log("Original Salary:" + salary);

let bonus = salary * 0.10;
console.log("Bonus:" + bonus);

let finalSalary = salary + bonus;
console.log("Final Salary:" + finalSalary);

// task 3:

let email = "admin@gmail.com";
let password = "1234";

if (email == "admin@gmail.com" && password == "1234") {
    console.log("Login Success");
} else if (email == "admin@gmail.com" && password == "12345") {
    console.log("Login Failed");
}

// task 4:

let price = 2000;
console.log(price > 1000);

let discount = price * 0.20;
console.log(discount);

let finalAmount = price - discount;
console.log(finalAmount);

// task 5:

let products = ["Laptop","Mobile","Mouse","Keyboard"];
console.log(products[0]);
console.log(products[products.length-1]);
console.log(products);

//task 6:

let employee = {
    name:"Yogeshwari",
    department:"Development",
    salary:30000
}

console.log(employee);
console.log(employee.name);
console.log(employee.salary);

// task 7:

let shirt = 500;
let pant = 1000;
let shoe = 1500;
console.log("Total bill:" + (shirt + pant + shoe));

let total = 3000;
let Discount = total * 0.10;
console.log("Discount:" + Discount);
console.log("Final Amount:" + (total - Discount));

// task 8:

let age = 19;


if(age >= 18) 
    console.log("Eligible for Voting");
else 
    console.log("Not Eligible");

// task 9:

let a = 10;
++a;
console.log(a);

a++;
console.log(a);

--a;
console.log(a);

a--;
console.log(a);

// task 10:

let isPresent = true;
let completedTask = true;

if (isPresent && completedTask){
    console.log("Eligible for Salary");
} else {
    console.log("Not Eligible");
}

// last task:

let Employee = {
    id:101,
    name:"Yogeshwari",
    department:"Development",
    salary:35000,
    experience:"2 Years"
}
    bonus = salary * 0.10;
let Performance = "Good";

console.log("Employee ID :" + Employee.id);
console.log("Employee Name :" + Employee.name);
console.log("Department :" + Employee.department);
console.log("Salary :" + Employee.salary);
console.log("Experience :" + Employee.experience);
console.log("Bonus:" + bonus);
console.log("Final Salary:" + (salary + bonus));
console.log("Performance Status:" + Performance);