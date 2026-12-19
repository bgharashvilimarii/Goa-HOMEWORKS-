// main.js ფაილში:
//1

import {list} from "./products.js"
list.push("Keyboard")
list.pop("Phone")
list.push("Mouse")

console.log(list)

// main.js ფაილში:
// შემოიტანე ობიექტი import-ის გამოყენებით.
//2

import student from "./products.js"
student.name = "luka"
student.age +=  2
student.score = 95
student.city = "Tbilisi"
console.log(student)

//3
// შემოიტანე სამივე მონაცემი. 
import {balance, buyProduct} from "./shop.js"
import shopInfo from "./shop.js"
buyProduct(30)
buyProduct(20)
shopInfo.city = "batumi"
console.log(shopInfo)
console.log(balance)
