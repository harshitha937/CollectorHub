import { Outlet } from "react-router-dom";
import Navbar from "../components/common/Navbar";


const MainLayout = () => {

return (

<>

<Navbar/>


<main

style={{

minHeight:"calc(100vh - 64px)",

paddingTop:"20px",

paddingLeft:"12px",

paddingRight:"12px"

}}

>

<Outlet/>

</main>


</>

);

};


export default MainLayout;