import { useState } from "react";

function PostHeader({name,profilePic}){

    const [showOptions , setShowOptions] = useState(false)

    return(
        <div className="postHeader">
           <img className="profilePic" src={profilePic} alt="" />
           <p className="userName" >{name}</p>
           <i className="bi bi-three-dots iconHover optionsStyle"
           onClick={() => setShowOptions(!showOptions)} ></i>
        {showOptions && (
        <div className="optionsMenu">
          <p>Report</p>
          <p>Unfollow</p>
          <p>Go to post</p>
          <p>Cancel</p>
        </div>
      )}
        </div>

    );
}

export default PostHeader;