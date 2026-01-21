import { Routes, Route } from "react-router-dom";
import SignIn from "./Signin";
import SignUp from "./Signup";


const Allroute = () => {
  return (
    <Routes>
      {/* <Route path="/" element={<Home />} /> */}
      {/* <Route path="/signin" element={<SignIn/>} /> */}
      {/* <Route path="/signup" element={<SignUp />} /> */}
      <Route path="/signin" element={<SignIn/>}/>
      <Route path="/signup" element={<SignUp/>}/>
    </Routes>
  );
};

export default Allroute;
