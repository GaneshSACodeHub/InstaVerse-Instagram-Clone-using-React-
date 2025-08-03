import React from 'react'
import instaverseLogo from './assets/Instaverse innerlogo.png';

// Function to render the sidebar of the application
function Sidebar() {
  // Return a div containing an image of the app's logo
  return (
    <div className=' m-3 position-fixed '>
     <div className='d-flex flex-column gap-3'>
        <img className='logo-text' src={instaverseLogo} alt='Appname'/>
        <div><i className="bi bi-person-circle"></i>Profile</div>
        <div><i className="bi bi-houses-fill"></i>Home</div>
        <div><i className="bi bi-search"></i>Search</div>
        <div><i className="bi bi-compass"></i>Explore</div>
        <div><i className="bi bi-film"></i>Reels</div>
        <div><i className="bi bi-chat-dots-fill"></i>Messages</div>
        <div><i className="bi bi-app-indicator"></i>Notification</div>
        <div><i className="bi bi-person-fill-add"></i>Create</div>
    </div>

    <div className='position-fixed bottom-0 d-flex flex-column gap-3 mb-3'>
        <div><i className="bi bi-threads-fill"></i>Threads</div>
        <div><i className="bi bi-list"></i>More</div>
    </div>
    </div>
   
  )
}

export default Sidebar