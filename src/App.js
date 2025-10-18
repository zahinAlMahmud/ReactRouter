import { Routes, Route } from "react-router-dom";
import { Home } from "./components/Home";
import { About } from "./components/About";
import { Navbar } from "./components/Navbar";
import { OrderSummary } from "./components/OrderSummary";
import { Nomatch } from "./components/Nomatch";
import { Product } from "./components/Product";
import { New } from "./components/New";
import { Feature } from "./components/Feature";
import { User } from "./components/User";
import { UserDetail } from "./components/UserDetail";
import { Admin } from "./components/Admin";
import { Profile } from "./components/Profile";
import { AuthProvider } from "./components/auth";
import { Login } from "./components/Login";
import { RequireAuth } from "./components/RequireAuth";
function App() {
  return (
    <>
      <AuthProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="about" element={<About />}></Route>
          <Route path="order-summary" element={<OrderSummary />}></Route>
          <Route path="*" element={<Nomatch />}></Route>
          <Route path="/product" element={<Product />}>
            <Route index element={<Feature />} />
            <Route path="Feature" element={<Feature />}></Route>
            <Route path="New" element={<New />}></Route>
          </Route>
          <Route path="user" element={<User />}>
            <Route path=":userId" element={<UserDetail />}></Route>
            <Route path="admin" element={<Admin />}></Route>
          </Route>
          <Route
            path="profile"
            element={
              <RequireAuth>
                <Profile />
              </RequireAuth>
            }></Route>
          <Route path="login" element={<Login />}></Route>
        </Routes>
      </AuthProvider>
    </>
  );
}

export default App;
