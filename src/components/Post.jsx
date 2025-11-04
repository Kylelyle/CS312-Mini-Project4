import React from "react";




function Post(props)
{
    return(
        <div className="singlepost">
            <h3>
                {props.title}
            </h3>
            <h4>
                By: {props.name}
            </h4>
            {/* <form action="/edit" method="POST" id="<%=i%>">
                <button id="edit" name="editbutton" value="<%=i%>">Edit</button>
            </form> */}
            {/* <form action="/deleteblog" method="POST">
                <button id="Delete" name="delbutton" value="<%=i%>">Delete</button>
            </form> */}
            <h5>
                Posted on:
                {props.date}
            </h5>
            <div>
                {props.blogpost}
            </div>
        </div>
    );
}

export default Post; 