import React, { useState } from "react";

function CreatePost(props)
{
    var date = new Date();
    const newPost = [];
    const [title, setTitle] = useState("");
    const [postContent, setPost] = useState("");

    function onSubmit()
    {
        newPost.push({ name: props.username, date: date.toLocaleString(), title: title, blogpost: postContent });
        props.onAddPost(newPost);
        setTitle("");
        setPost("");

    }


    function titleChange()
    {
        setTitle(event.target.value);
    }

    function PostChange()
    {
        setPost(event.target.value);
    }

    return(
        <div id="posttable">

                    {/* <tr>
                        <td class="textbox">
                            <input type="text" id="username" name="username" maxlength="20" required />
                        </td>
                    </tr> */}

                        <div className="row">
                            <label htmlFor="title">Title</label>
                        </div>

                    <div className="row">
                        <div className="textbox">
                            <input onChange={titleChange} type="text" id="title" name="title" 
                            maxLength="80" required value ={title}></input>
                        </div>
                    </div>

                        <div className="row">
                            <label htmlFor="Content">Post</label>
                        </div>
                    <div className="row">
                        <div className="textbox">
                            <textarea onChange={PostChange} type="text" id="post" name="post" 
                            value = {postContent} required ></textarea>
                        </div>
                    </div>

                        <div className="row">
                            <button value="Submit Post" onClick={onSubmit} >Submit Post</button>
                        </div>

        </div>
        );

}

export default CreatePost;
