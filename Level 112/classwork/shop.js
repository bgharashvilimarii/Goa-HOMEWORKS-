// დავალება 3 — Named და Default Export ერთად (5 წუთი)
// შექმენი shop.js ფაილი, რომელშიც:


// შექმენი ობიექტი shopInfo, რომელშიც იქნება მაღაზიის სახელი და ქალაქი.

let balance = 100
function buyProduct(x) {
    balance -= x
}

let shopInfo = {
    shopname: "fresco",
    city: "Tbilisi"
}
export {balance, buyProduct}
export default shopInfo