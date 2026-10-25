fetch("https://fakestoreapi.com/products")
.then((response) => response.json())
.then((data) => {
    for(const prod of data) {
      console.log(prod.id)
      console.log(prod.title)
      console.log(prod.price)
    }
  }).catch((err) => console.log(err))