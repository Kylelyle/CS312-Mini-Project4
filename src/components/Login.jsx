import React from "react";
import { useState } from "react";
function Login(props)
{
    const [username, setName] = useState("");
    const newUser = []; 
    function userNameChange()
    {
        setName(event.target.value);
    }

    const [password, setPass] = useState("");

    function passChange()
    {
        setPass(event.target.value);
    }

    function onSubmit()
    {
        newUser.push({ username: {username}, password : {password} });
        props.onSignIn(newUser);
        setPass("");
        setName("");
    }

    return (
        <div>
            <h4>Username:</h4>
            <div className="textbox">
                <input onChange={userNameChange} type="text" id="UserName" name="UserName" 
                maxLength="10" required value ={username}></input>
            </div>
            <h4>Password:</h4>
            <div className="textbox">
                <input onChange={passChange} type="password" id="password" name="password" 
                maxLength="10" required value ={password}></input>
            </div>
            <div className="row">
                <button value="Sign in" onClick={onSubmit} >Sign in</button>
            </div>
            
        </div>
    );
}

export default Login;