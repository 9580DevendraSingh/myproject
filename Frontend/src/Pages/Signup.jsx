import './Signup.css';
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from "axios";

//const props = 
//function Login({Props})
function SIGNUP ({setUser,setLogin}) {
  const navigate = useNavigate();
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  //
 const [data, setData] = useState([]);

  async function submithandler(e) {
    e.preventDefault();

//   console.log({
//     username,
//     email,
//     password,
//     confirmPassword,
// });

    const applicationData = {
      username,
      email,
      password,
      confirm_password: confirmPassword,
    };
    // console.log('ssdfghjk',applicationData);


      try {
      const response = await axios.post('http://localhost:8000/api/practice', applicationData);
       alert("✅ Application Submitted Successfully!");
      console.log(response.data);

      if (response.data) {
        setUser(response.data);
        setLogin(true);
        localStorage.setItem('token', 'user-auth-token');
        localStorage.setItem('user', JSON.stringify(response.data));
        navigate('/userdetails');
      }
      // details(); 
      

    } catch (error) {
      console.error("❌ Error submitting form:", error.response?.data || error.message);
      alert("❌ Failed to submit application");
    }
  }

  //
// const details = async () => {
//   try {
//     const result = await axios.get('http://localhost:8000/api/practice');
//     console.log("Fetched Data:", result.data);
//     //
//     setData(result.data);
//   } catch (err) {
//     console.error("Error fetching data:", err);
//   }
// };


//  useEffect(() => {
//   details();
// }, []);


  return (
    <div className="signup-wrapper">
    <div className="job-form-container">
      <h2>SIGNUP</h2>

        {/* Tab switch buttons */}
      <div className="tab-switch">
        <button onClick={() => navigate('/login')}>Login</button>
        <button className="active">Signup</button>
      </div>

       {/* Signup form */}
      <form className="job-form" onSubmit={submithandler}>
        <div className="form-group">
          <div className="form-field">
            <label>User Name</label>
            <input type="text" value={username} onChange={(e) => setUserName(e.target.value)} required placeholder="Enter your User Name" />
          </div>
        </div>

        <div className="form-group">
          <div className="form-field">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="Enter your email" />
          </div>
        </div>

        <div className="form-group">
          <div className="form-field">
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="Enter password" />
          </div>
          <div className="form-field">
            <label>Confirm Password</label>
            <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required placeholder="Confirm password" />
          </div>
        </div>


        <button type="submit">SIGNUP</button>
      </form>
    </div>
    </div>
  );
}

export default SIGNUP;
