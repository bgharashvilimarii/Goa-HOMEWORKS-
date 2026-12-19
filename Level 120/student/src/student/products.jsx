const ProductsComp = (props) => {
    return (
        <div>
            <p>{props.product.name}</p>
            <p>{props.product.price}</p>
            <p>{props.product.category}</p>
        </div>
    )
}

export default ProductsComp;