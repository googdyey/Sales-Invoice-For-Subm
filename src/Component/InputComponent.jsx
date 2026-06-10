import "../Assets/Css/InputComponent.css"
export default function InputComponent ({formData, handleChange }) {

  return (
 
  <>
    <div className="input-container">
            <div className="input-group item1">
                <div className="item1-child1">
                    <label htmlFor="invoiceNO">Invoice #</label>
                    <input
                        id="invoiceNo"
                        type="text"
                        value={formData.invoiceNo}
                        placeholder="001"
                        onChange={handleChange}
                    />
                </div>

                <div className="item1-child2">
                    <label htmlFor="date">Date</label>
                    <input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={handleChange}
                    />
                </div>

            </div>
            <div className="input-group item2">
                <label htmlFor="customer">Customer</label>
                <input
                    type="text"
                    id="customer"
                    value={formData.customer}
                    placeholder="Your name."
                    onChange={handleChange}
                />
            </div>
            <div className="input-group item3">
                <label htmlFor="address">Address</label>
                <textarea
                    id="address"
                    name="address"
                    rows={4}
                    autoComplete="off"
                    value={formData.address}
                    placeholder="Your address."
                    onChange={handleChange}
                />
            </div>
        </div>
    {/* <div className="marginBottom inputcomponentcontainer">
   
    <div className="marginBottom spacer">
    <div className="labelinputcontainer">
        <label htmlFor="invno">Invoice #</label>
        <input id="invno" type="number" />
    </div>
    
    <div className="labelinputcontainer">
        <label htmlFor="date">Date</label>
        <input id="date" type="date"/></div>
    </div>

    <div className="marginBottom labelinputcontainer ">
        
        <label htmlFor="customer">Customer</label>
        <input id="customer" type="text"/></div>

    <div className="marginBottom labelinputcontainer">
        <label htmlFor="address">Address</label>
        <textarea id="address" rows="3"></textarea></div>


    </div> */}

    
  
  </>  
    

  )




}
