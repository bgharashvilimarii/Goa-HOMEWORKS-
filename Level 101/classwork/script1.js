// function squareDigits(num){
//   str = String(num);
//   list = []
//   for(let x of str) {
//     list.push(Number(x) ** 2)
//   }
//   return list.join('')
  
// }

// console.log(squareDigits(3212))


function accum(s) {
    list = []
    let num = 0
    for(let i of s) {
        let um = i.toUpperCase();
        for(let n = 0; n < num; n++) {
            um += i.toLowerCase();
        }
        list.push(um)
        num++

    }
    return list.join("-")

  

}

console.log(accum("ZpglnRxqenU"))