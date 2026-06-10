import "../Assets/Css/Products.css"
export default function Products ({
    items,
    productsData,
    handleChange,
    handleItem,
    handleClearItem
}) {

    const handleAdd = () => {
        if (!productsData.product) {
            alert('Please select product before adding')
            return;
        }

        const totalAmount = (productsData.price * productsData.quantity).toFixed(2)
        handleItem(totalAmount)
    }

    const isValid = productsData.product
return (

<>
     <div className="product-container light-border">
            <div className="input-group">
                <div className="item1">
                    <label htmlFor="product">Product</label>
                    <select
                        id="product"
                        value={productsData.product}
                        onChange={handleChange}
                    >
                        <option value="">Select Product</option>
                        <option value="Product1">Product 1</option>
                        <option value="Product2">Product 2</option>
                        <option value="Product3">Product 3</option>
                    </select>
                </div>
                <div className="item2">
                    <label htmlFor="quantity">
                        Quantity
                    </label>
                    <input
                        type="number"
                        id="quantity"
                        placeholder="0"
                        value={productsData.quantity}
                        onChange={handleChange}
                    />
                </div>
                <div className="item3">
                    <label htmlFor="price">
                        Price
                    </label>
                    <input
                        type="number"
                        id="price"
                        placeholder="0"
                        value={productsData.price}
                        onChange={handleChange}
                    />
                </div>
            </div>
            <div className="button-group">
                <div className="button-container">
                    <button
                        className="btn add"
                        onClick={handleAdd}
                        disabled={!isValid}
                    >
                        {"Add"}
                    </button>
                    <button
                        className="btn clear"
                        onClick={handleClearItem}
                    >
                        {'Clear'}
                    </button>
                </div>
            </div>
        </div>

   
</>



)




}