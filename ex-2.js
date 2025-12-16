//Exercise #2: At Least Five Function
const studentScoresRoom1 = [90, 40, 67, 80, 100, 15, 86, 12, 99, 67];
const studentScoresRoom2 = [78, 98, 23, 15, 40, 12, 40, 67, 80, 100];
const studentScoresRoom3 = [67, 80, 100, 15, 12, 40, 67, 80, 100, 67];

function checkGradeOver70(score) {  // เช็คคะแนนแค่ที่ละคะแนน ที่รับมาจาก operation(array[i])
  return score > 70;  // เเงื่อนไขคือ คะแนนมากกว่า 70 จะส่งค่า true กลัับไปปป
}
//                  รับข้อมูล   ประมวลผล
function atLeastFive(array, operation) {
  let count = 0;   // ตัวแปรไว้นับจำนวน     ** จำเป็นต้องสร้างไว้นอก loop เพื่อไม่ให้ถูกรีเซ็ตค่าที่บันทึกไว้

  //    เริ่มวน loop ตามโจทย์
  for (let i = 0; i < array.length; i++) {
  //   Declare ตัวแปร isPass มาเพื่อเก็บค่า true ที่ส่งไปเช็ค
  let isPass = operation(array[i])    //  operation(array[i] หมายถึง นำค่าของ array[i] แต่ละตัว ทุกตัว ไปให้ operation ตรวจสอบ )
  if (isPass === true) {    //  ถ้าส่งไปเช็คแล้วผ่าน หรือ ส่งไปเช็คแล้ว true 
    count = count +1 // count ที่สร้างเอาไว้เพื่อนัับจำนวนจะ +1
  }
  console.log(count) // เช็คยอดรวมที่ count นับได้ เป็น 5 4 4
  }
  return count >= 5; // ส่งกลับ count มากกว่าหรือเท่ากับ 5 จะเป็น true ต่ำหว่าจะเป็น false 
}


let scoreRoom1Result = atLeastFive (studentScoresRoom1 , checkGradeOver70)
let scoreRoom2Result = atLeastFive (studentScoresRoom2 , checkGradeOver70)
let scoreRoom3Result = atLeastFive (studentScoresRoom3 , checkGradeOver70)

console.log(scoreRoom1Result); //true
console.log(scoreRoom2Result); //false
console.log(scoreRoom3Result); //false

/*
====================================

1. ใน Exercise นี้ ฟังก์ชันใดเป็น Callback Function?

      function checkGradeOver70 ถูกนำไปเป็น argument ของ atLeastFive แทนค่า operation  **จุดสังเกตุ อยู่ในวงเล็บ

2. ใน Exercise นี้ ฟังก์ชันใดเป็น Higher Order Function?

      function atLeastFive ดึง function checkGradeOver70 มาเป็น argument ตัวเองในตอน excute  **จุดสังเกตุ อยู่นอกวงเล็บ

====================================
*/
