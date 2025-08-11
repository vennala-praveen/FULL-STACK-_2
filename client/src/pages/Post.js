import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router';
function Post() {
    let { id } = useParams();
    const [postObject, setPostObject] = useState({});

    useEffect(() => {
        axios.get(`http://localhost:5002/posts/byId/${id}`)
        .then((response) => {
            setPostObject(response.data);
        });
    });

  return (
    <div className='postPage'>
        <div className='leftSide'>
            <div className='post' id='individual'>
                <div className='title'>{postObject.title}</div>
                <div className='body'>{postObject.postText}</div>
                <div className='footer'>{postObject.username}</div>
            </div>
        </div>

        <div className='rightSide'>Comment Section</div>
    </div>
  )
}

export default Post
