import React from 'react'
import { useState , useEffect } from 'react'
function Suggestion() {

    const [profile, setProfile] = useState(null);
    const [suggestion, setSuggestion] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3300/profile')
        .then(data => data.json())
        .then(data => setProfile(data))
        .catch(err => console.log(err))

        fetch('http://localhost:3300/suggestions')
        .then(data => data.json())
        .then(data => setSuggestion(data))
        .catch(err => console.log(err))

    },[]);

  return (
    <div>
        <div className='suggestion-box m-4 position-fixed'>
            {profile ? 
        <div className='d-flex align-items-center justify-content-between my-3'>
          <div className='d-flex align-items-center'>
             <img className="dp rounded-circle"src={profile.profile_pic} alt='Profile Pic' />
             <div className='ms-2'>
             <h5 className='mb-0'>{profile.username}</h5>
             </div>
          </div>
             <small className='text-primary ms-auto'>Switch</small>  
        </div>
        : <p>Loading...</p> } 

        <div className='d-flex justify-content-between align-items-center my-2'>
            <p className='mb-0'>Friends For You</p>
            <b className=' text-primary'>See All</b>
        </div>

                 {suggestion.length > 0 ? (
             <div>
                {suggestion.map((suggest) => (
                    <div key={suggest.id} className='d-flex '>
                        <div className='d-flex align-items-center'>
                            <img className="dp rounded-circle"src={suggest.profile_pic} alt='Profile Pic' />
                            <h5>{suggest.username}</h5>
                            <p className='text-primary ms-auto'>Follow</p>
                        </div>
                    </div>
                ))}
            </div>

        ) : (
            <div>Loading Friends...</div>
        )}


        </div>    
    </div>
  )
}

export default Suggestion