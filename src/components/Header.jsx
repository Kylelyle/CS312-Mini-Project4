import React from "react";
import { useState } from "react";
import Login from "./Login";
function Header(props)
{
    const [showlogin, setShowLogin] = useState(false)
    function login()
    {
        setShowLogin(true);
        return <Login/>;    
    }
    function handleSignIn(userCheck)
    {
        const findUser = props.users.find(
            u => u.username === userCheck[0].username.username && u.password === userCheck[0].password.password
        );
        console.log(userCheck);
        console.log(findUser);
    }
    return(
        <div>
            <h1>KYLE'S Blog</h1>
            {props.loggedIn === false && !showlogin && <button onClick={login}>Sign In</button>}
            {props.loggedIn === false && showlogin && <Login onSignIn={handleSignIn}/>}
            {props.loggedIn === true && 
            <div className="row">
                <label htmlFor="name">Welcome: {props.username}</label>
            </div>}
            
        </div>
    );
}

export default Header;