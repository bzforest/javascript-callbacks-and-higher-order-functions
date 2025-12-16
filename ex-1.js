// Exercise #1: For Each Function
const employeeSalaries = [20005, 40000, 32000, 14500, 344000];

function addSalary5000(previousSalary) { 
  return previousSalary + 5000        // รอรับค่ามาบวก แล้วส่งคืน
}

function forEach(array, operation) {
  let salariesCalcurate = [];  // ตะกร้าเปล่า ที่ทำรอไว้ใส่ค่าใหม่ 

  for (let i = 0; i < array.length; i++) {
    salariesCalcurate.push(operation(array[i])) // เอาค่าใหม่ ใส่ตะกร้า เตรียมส่งออก
  }
  return salariesCalcurate  // ส่งตะกร้าใบใหม่ออกไป
}

forEach(employeeSalaries , addSalary5000)

let newEmployeeSalaries = forEach(employeeSalaries , addSalary5000)

console.log(newEmployeeSalaries);

/*
====================================

1. ใน Exercise นี้ ฟังก์ชันใดเป็น Callback Function?
        
          funtion addSalary5000       **เพราะถูกส่งไปเป็น Argument ที่บรรทัด 17 กับ 19  (ในวงเล็บ)

2. ใน Exercise นี้ ฟังก์ชันใดเป็น Higher Order Function?

          function forEach            **เพราะดึง function addSalary5000 มาเป็น Argument  (นอกวงเล็บ)

====================================
*/
