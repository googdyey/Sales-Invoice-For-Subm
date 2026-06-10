import Products from "./Product";
import Table from "./Table.jsx"
export default function ProductTable ({
    items,
    productsData,
    handleChange,
    handleItem,
    handleClearItem
}) {

return (


    <>
    
        <div className="product-table-container light-border">
            <Products 
                productsData={productsData}
                handleChange={handleChange}
                handleItem={handleItem}
                handleClearItem={handleClearItem}
            />
            <Table items={items}/>
        </div>
    
    
    
    </>

)


}
