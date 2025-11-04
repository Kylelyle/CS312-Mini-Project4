import { useState } from 'react'
//import { dirname } from "path";
//import { fileURLToPath } from "url";
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
//import express from "express";
import bodyParser from "body-parser";
//import './App.css'
import Header from './components/Header'
import Post from './components/Post'
import Login from './components/Login'
import CreatePost from './components/NewPost';


let editindex = NaN;

var date = new Date();
var isloggedin = false;
const currentUser = [];
const wallposts = [];
const users = [{username: "Kyle123", password : "123" }, {username: "Appleman", password : "23" }];

function App() {
  const username = "Kyle";
  let postid = 1; 
  
  const [wall, displayPost] = useState(wallposts);

  function handleAddPost(newPost) {
    displayPost((prevWall) => [newPost, ...prevWall]);
  }

  function handleSignIn(newUser)
  {

  }

  function signup(newUser)
  {

  }

  function refreshWall()
  {
    displayPost(wallposts);
  }
  
  return (
    <div>
      <Header loggedIn ={isloggedin} username = {currentUser} users ={users}/>
      {isloggedin === false && <CreatePost username={username} onAddPost={handleAddPost} />}
      {wall.map( postData => {
        console.log(postData);
        return (<Post 
          key = {postid++}
          title={postData[0]["title"]} 
          name = {postData[0]["name"]} 
          date = {postData[0]["date"]} 
          blogpost = {postData[0]["blogpost"]} 
        />)}
      )}
    </div>
  )
}



export default App
