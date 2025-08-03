import React from 'react'
import { useState , useEffect } from 'react'

function Posts() {

    const[posts , setPosts] = useState([]);

    useEffect(() => {

        fetch('http://localhost:3300/posts').
        then((data) => data.json()).
        then((data => setPosts(data))).
        catch(err => console.log(err))

    },[]);


  return (

    <div className='d-flex justify-content-center'>
        {posts.length > 0 ? (
             <div>
                {posts.map((post) => (
                    <div className='my-3' key={post.id}>
                        <div className='d-flex'>
                            <img className="dp rounded-circle"src={post.user.profile_pic} alt='Profile Pic' />
                            <h5>{post.user.username}</h5>
                        </div>
                        <img className="post" src={post.image} alt='post img'/>
                        <div>
                            <i className ="bi bi-heart"></i>
                            <i className ="bi bi-chat-dots"></i>
                            <i className ="bi bi-send-arrow-up"></i>
                        </div>
                        <div>
                             <b>{post.likes} Hearts</b>
                        </div>
                        <p>{post.caption}</p>
                    </div>
                ))}
            </div>

        ) : (
            <div>Loading...</div>
        )}
    </div>

  )
}

export default Posts