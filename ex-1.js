// Exercise #1: For Each Function
const employeeSalaries = [20005, 40000, 32000, 14500, 344000];

function addSalary5000(previousSalary) {
  // Start coding here
  return previousSalary + 5000;
}

function forEach(array, operation) {
  // Start coding here
  let result = [];
  for (let i = 0; i < array.length; i++) {
    let newSalary = operation(array[i]);
    result.push(newSalary);
    
  }
    return result ;

  }

  
// Using `forEach` function here 

let newEmployeeSalaries = forEach(employeeSalaries,addSalary5000);
console.log(newEmployeeSalaries);

/*
====================================

1. ใน Exercise นี้ ฟังก์ชันใดเป็น Callback Function? // addSalary5000

2. ใน Exercise นี้ ฟังก์ชันใดเป็น Higher Order Function? // forEach

====================================
*/
