import { Suspense, useState } from "react"
import Bannar from "./components/Bannar/Bannar"
import Navbar from "./components/Navbar/Navbar"
import AllTickets from "./components/AllTickets/AllTickets"
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Footer from "./components/Footer/Footer";

function App() {
  const fetchData = fetch('./data.json')
  .then(res => res.json())

  const [inProgressCount, setInProgressCount] = useState(0);
  const [resolvedCount, setResolvedCount] = useState(0);

  const hundleTicketClick = () =>{
    setInProgressCount(inProgressCount + 1)
  }

  const hundleCompliteCount = () =>{
    setInProgressCount(p => p - 1)
    setResolvedCount(p => p + 1)
  }


  return (
    <>
     <Navbar></Navbar>

     <Bannar inProgressCount={inProgressCount} resolvedCount={resolvedCount}></Bannar>

     <Suspense fallback={<h1>Loading...</h1>}>
        <AllTickets fetchData={fetchData} hundleTicketClick={hundleTicketClick} hundleCompliteCount={hundleCompliteCount}></AllTickets>
     </Suspense>

     <ToastContainer position='top-right' autoClose={2000} />

     <Footer></Footer>
    </>
  )
}

export default App
