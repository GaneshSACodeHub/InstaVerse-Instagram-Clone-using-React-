import React, { useEffect, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
function ViewStory() {

  const { id, tot } = useParams();
  const[story, setStory] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:3300/story/${id}`)
    .then(data => data.json())
    .then(data => setStory(data))
    .catch(err => console.log(err))
  },[id]);

  if(id > tot  || id <=0){
    navigate('/');
  }

  return (
    <div>
        {story ? 
        <div className="d-flex justify-content-center align-items-center m-2">
            <Link to={`http://localhost:5173/story/${Number(id)-1}/${tot}`}><i class="bi bi-caret-left-square-fill"></i></Link>
            <img src={story.image} alt='storyimg' className='vh-100' />
            <Link to={`http://localhost:5173/story/${Number(id)+1}/${tot}}`}><i class="bi bi-caret-right-square-fill"></i></Link>
        </div> : 
        <div>Loading...</div>}
    </div>
  )
}

export default ViewStory