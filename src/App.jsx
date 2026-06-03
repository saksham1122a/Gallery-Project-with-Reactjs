import axios from 'axios'
import {useState} from 'react'
const App = () => {
  /* useState is a hook in React that allows you to add state to functional components. It returns an array with two elements: the current state value and a function to update that state. In this code, we are using useState to create a state variable called userData, which is initialized as an empty array. The setUserData function is used to update the userData state when we receive data from the API call. When the getData function is called, it makes an asynchronous GET request to the specified API endpoint using axios. Once the response is received, it updates the userData state with the data from the response. This allows us to store and manage the data retrieved from the API within our component.  */
  const [userData, setUserData] = useState([])

  const getData = async () => {

 /* Just to know
    axios.post("https://picsum.photos/v2/list?page=2&limit=100",{username:'saksham', password:'sakshamishere'})
    */

    const response = await axios.get("https://picsum.photos/v2/list?page=2&limit=15")
    setUserData(response.data);
    console.log(response.data);
    
  }
  return (
    <div className= "bg-black h-screen p-4 text-white" >
      <button
        onClick={getData} 
       className=" bg-green-500 active:scale-95 px-5 py-2 mb-3 rounded text-white">
        GetData
        </button>
    </div>
  )
}

export default App
