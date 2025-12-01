const employees = [
  { id: 1, name: "Alice", department: "HR", salary: 50000, skills: ["Communication", "Recruitment"] },
  { id: 2, name: "Bob", department: "Engineering", salary: 70000, skills: ["JavaScript", "React", "Node.js"] },
  { id: 3, name: "Charlie", department: "Engineering", salary: 80000, skills: ["Java", "Spring", "SQL"] },
  { id: 4, name: "David", department: "Finance", salary: 60000, skills: ["Excel", "Budgeting"] },
  { id: 5, name: "Eva", department: "HR", salary: 55000, skills: ["Communication", "Onboarding"] },
];

// 1 Group employees by department
// Output should be an object where keys are department names and values are arrays of employee names.
// output : 
// {
//   HR: ["Alice", "Eva"],
//   Engineering: ["Bob", "Charlie"],
//   Finance: ["David"]
// }

let employeesDepartment = (employeesObj, target, get) => {
  let obj = {};
  employeesObj.forEach((x) => { obj[x[target]] = [] });
  Object.keys(obj).forEach((n) => { employeesObj.forEach(x => { n == x[target] ? obj[n].push(x[get]) : false; }) })
  return obj
}

let objemployeesName = employeesDepartment(employees, 'department', 'name')
// console.log(objemployeesName);



// 2 Find the highest-paid employee in each department
// Return an object mapping department → highest-paid employee’s name.
// output :
// {
//   HR: "Eva",
//   Engineering: "Charlie",
//   Finance: "David"
// }
let employeesHighSalary = (employeesObj, target, get) => {
  let obj = {};
  employeesObj.forEach((x) => { obj[x[target]] = [] });
  Object.keys(obj).forEach((n) => {
    employeesObj.forEach(x => { n == x[target] ? obj[n].push(x[get]) : false; })
    // obj[n].forEach((n)=>{
    //   console.log(n,x);
    // })
  });
  return obj
}

let objemployeesHighSalary = employeesHighSalary(employees, 'department', 'salary')
console.log(objemployeesHighSalary);


// 3 Generate a unique list of all skills across employees (no duplicates, sorted alphabetically)
// output : ["Budgeting", "Communication", "Excel", "Java", "JavaScript", "Node.js", "Onboarding", "React", "Recruitment", "SQL", "Spring"]

// 4 Create a function findEmployeesBySkill(skill)

// Input: "Communication"
// Output: ["Alice", "Eva"]

// Input: "React"
// Output: ["Bob"]

// 5 Create a new object where each skill is a key, and its value is the list of employees who have that skill.
// Output:
// {
//   Communication: ["Alice", "Eva"],
//   React: ["Bob"],
//   SQL: ["Charlie"],
//   ...
// }

