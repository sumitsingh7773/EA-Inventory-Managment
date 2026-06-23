import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import ProtectedRoute from "./components/ProtectedRoute";
function App(){
return (
<BrowserRouter>
<Routes>
<Route
path="/"
element={<Login/>}
/>
<Route

path="/register"

element={<Register/>}

/>
<Route

path="/dashboard"
element={
<ProtectedRoute>
<Dashboard/>
</ProtectedRoute>
}

/>



<Route

path="/add-product"

element={

<ProtectedRoute>

<AddProduct/>

</ProtectedRoute>

}

/>



<Route

path="/edit-product/:id"

element={

<ProtectedRoute>

<EditProduct/>

</ProtectedRoute>

}

/>



</Routes>


</BrowserRouter>

)

}


export default App;