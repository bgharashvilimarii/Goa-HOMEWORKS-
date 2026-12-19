// შექმენით React-ის აპლიკაცია, რომელშიც გექნებათ დამატებით 2 კომპონენტი


function MyFirstComponent(){
    const products = [
    { id: 1, name: "Laptop", price: 1200, inStock: true },
    { id: 2, name: "Phone", price: 800, inStock: false },
    { id: 3, name: "Headphones", price: 150, inStock: true }
    ];

    function printproducts() {
        for(let i of products) {
            console.log(i)
        }
    }
    
    return (
        <button onClick={printproducts}>Click me</button>
    )
}


export default MyFirstComponent;



