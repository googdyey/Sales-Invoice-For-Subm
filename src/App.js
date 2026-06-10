import InputComponent from './Component/InputComponent'
import Title from './Component/Title'
import ProductTable from './Component/ProductTable'
import NotesAndAmount from './Component/NotesAndAmount'
import { useState } from 'react'
import { useFetch } from './lib/useFetch'

export default function App () {
    const [formData, setFormData] = useState({
      invoiceNo: '',
      date: '',
      customer: '',
      address: '',
    })

    const [productsData, setProductsData] = useState({
      product: '',
      quantity: 0,
      price: 0,
    })

    const [items, setItems] = useState([]);
    const  {sendData, getData} = useFetch()
  // const { sendData } = useSendData();

    // sets/saves customer/invoice info
    const handleChange = (e) => {
      const  { id, value } = e.currentTarget

      setFormData(prev => ({
        ...prev,
        [id]: value,
      }))
    }

  const handleProductUpdate = (e) => {
    const { id, value } = e.currentTarget
    setProductsData(prev => ({
      ...prev,
      [id]: id !== 'product' ? parseInt(value) : value
    }))
  }

  const handleItem = (amount) => {
    const newItem = {
      ...productsData,
      amount: amount
    }

    setItems(prev => ([
      ...prev,
      newItem
    ]))

    setProductsData({
      product: '',
      quantity: 0,
      price: 0,
    })
  }

  const handleClearItem = () => {
    setProductsData({
      product: '',
      quantity: 0,
      price: 0,
    })
  }

  // change when handling real data
  const handleSave = async () => {
    if (!items.length) {
      alert('You have not added any product.')
      return
    }
    const finalData = {
      ...formData,
      items
    }

    console.log(finalData)
    const stringified = JSON.stringify(finalData)
    const url = 'http://168.144.33.28:8081/api/v1/action/add'
    // run this if you want to get data
    // const res = await getData(url)
    // console.log(res)

    // run this if you want to send data
    // curl, frontend, backend => no response from backend
    await sendData(url, stringified)

    alert(stringified)
  }

  const handleCancel = () => {
    setItems([])
    handleClearItem()
    setFormData({
      invoiceNo:'',
      date: '',
      customer: '',
      address: '',
      notes: '',
    })
  }

    console.log(formData)
    console.log(productsData)
    console.log(items)
return (
  <>

  <div className="container"> 
    <Title />
    <InputComponent
      formData={formData}
      handleChange={handleChange}
    />
    <ProductTable
      items={items}
      productsData={productsData}
      handleChange={handleProductUpdate}
      handleItem={handleItem}
      handleClearItem={handleClearItem}
    />
    <NotesAndAmount 
      items={items}
      formData={formData}
      handleSave={handleSave}
      handleCancel={handleCancel}
      handleNotes={handleChange}
    />
  </div>
  </>


)



}