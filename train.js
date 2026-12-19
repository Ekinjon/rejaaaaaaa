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


// class Shop {
//     constructor(non, lagmon, cola) {
//         this.stock = {
//             non: non,
//             "lag'mon": lagmon,
//             cola: cola,
//         };
//     }

//     getTime() {
//         const now = new Date();
//         const hours = String(now.getHours()).padStart(2, "0");
//         const minutes = String(now.getMinutes()).padStart(2, "0");
//         return `${hours}:${minutes}`;
//     }


//     normalize(product) {
//         const name = String(product).toLowerCase();
//         return name === "lagmon" ? "lag'mon" : name;
//     }


//     qoldiq() {
//         const s = this.stock;
//         console.log(
//             `Hozir ${this.getTime()}da ${s.non}ta non, ${s["lag'mon"]}ta lag'mon va ${s.cola}ta cola mavjud!`
//         );
//     }

//     sotish(product, amount) {
//         const name = this.normalize(product);

//         if (!(name in this.stock)) {
//             console.log(`Hozir ${this.getTime()}da: "${product}" degan mahsulot yo'q!`);
//             return;
//         }
//         if (this.stock[name] < amount) {
//             console.log(
//                 `Hozir ${this.getTime()}da: ${name} yetarli emas! Mavjud: ${this.stock[name]}ta, so'ralgan: ${amount}ta`
//             );
//             return;
//         }

//         this.stock[name] -= amount;
//         console.log(`Hozir ${this.getTime()}da ${amount}ta ${name} sotildi.`);
//     }


//     qabul(product, amount) {
//         const name = this.normalize(product);

//         if (!(name in this.stock)) {
//             console.log(`Hozir ${this.getTime()}da: "${product}" degan mahsulot yo'q!`);
//             return;
//         }

//         this.stock[name] += amount;
//         console.log(`Hozir ${this.getTime()}da ${amount}ta ${name} qabul qilindi.`);
//     }
// }


// const shop = new Shop(4, 5, 2);

// shop.qoldiq();


// shop.sotish("non", 3);
// shop.qabul("cola", 4);
// shop.qoldiq();



// function checkContent(first, second) {
//   if (first.length !== second.length) {
//     return false;
//   }

//   let rest = second;

//   for (let i = 0; i < first.length; i++) {
//     const letter = first[i];

//     if (!rest.includes(letter)) {
//       return false;
//     }
//     rest = rest.replace(letter, "");
//   }
//   return true;
// }

// // Проверка
// console.log(checkContent("mitgroup", "gmtiprou")); 
// console.log(checkContent("hello", "world"));       
// console.log(checkContent("aab", "abb"));          
// console.log(checkContent("listen", "silent"));  

// function findDoublers(str) {
//   for (let i = 0; i < str.length; i++) {
//     for (let j = i + 1; j < str.length; j++) {
//       if (str[i] === str[j]) {
//         return true;
//       }
//     }
//   }
//   return false;
// }

// console.log(findDoublers("Rayan"));
// console.log(findDoublers("Sharif")); 



function countVowels(str) {
  let count = 0;

  for (let i = 0; i < str.length; i++) {
    if ("aeiou".includes(str[i].toLowerCase())) { // katta harifniyam uqish uchin
      count++;
    }
  }

  return count;
}

console.log(countVowels("Rolls and More"));
console.log(countVowels("SanSibastIAN"));
console.log(countVowels("HelloMoto"));