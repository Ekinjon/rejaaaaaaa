// console.log("Jack Ma maslahatlari ");
// const list = [
//  "yahshi talaba bo'ling",                         // 0-20
//  "to'gri boshliq tanlang va koproq hato qiling", // 20-30
//  "uzingizga ishlashni boshlang",                // 30-40
//  "siz kuchli bo'olgan narsalarni qiling",      // 40-50
//  "yoshlarga investitsiya qilin",              // 50-60
//  "endi dam oling"                            // 60-
// ];                          

// function giveAdvice(age, callback) {
//     if(typeof age !== "number") callback("insert a nimber", "null");
//     else if(age <= 20) callback(null, list[0]);
//     else if(age > 20 && age <= 30) callback(null, list[1]);
//     else if(age > 20 && age <= 30) callback(null, list[2]);
//     else if(age > 20 && age <= 30) callback(null, list[3]);
//     else if(age > 20 && age <= 30) callback(null, list[4]);
//     else{
//      setTimeout(function (){ 
//               callback(null, list[5]);
//      },5000);
//     }
// };

// console.log("passed here");

// giveAdvice(65, (err, data) => {
//     if(err) console.log("ERROR:", err);
//        else { console.log("JAVOB:", data) 
//     }
// });

// console.log("3");


// 22 korib chiqdimu hali qilmadim



// function countLetter(word, letter) {
//     let count = 0 
//     for(const item of letter){
//         if (item === word){ 
//             count++
//         }
//     }
// return count
// }

// console.log(countLetter("e","engineer"));


// function countDigits(str) {
//   let count = 0;

//   for (let i = 0; i < str.length; i++) {
//     if (str[i] >= "0" && str[i] <= "9") {
//       count++;
//     }
//   }

//   return count;
// }

// console.log(countDigits("ad2a54y79wet0sfgb9")); 
// console.log(countDigits("hello")); 
// console.log(countDigits("MIT-A11")); 