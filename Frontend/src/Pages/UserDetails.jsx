import './UserDetails.css';
import React, { useEffect, useState } from "react";
import axios from "axios";

function UserDetails({user}) {
     console.log("Contact user prop:", user);

  return (
    <div className="contact-page">
      <h1>This is Contact Page</h1>

      <h3 style={{ marginTop: "3rem" }}>Submitted Application</h3>
      {user && Object.keys(user).length > 0 ? (
        <table>
          <thead style={{ background: "#eee" }}>
            <tr>
              <th>UserName</th>
              <th>Email</th>
              <th>Password</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>{user.confirm_password}</td>
            </tr>
          </tbody>
        </table>
        
      ) : (
        <p>No user data found</p>
      )}
    </div>
  
  );
}

export default UserDetails;
