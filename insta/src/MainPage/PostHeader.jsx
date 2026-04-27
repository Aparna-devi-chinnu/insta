import { useState } from "react";
import Options from './Options'

function PostHeader({name,profilePic}){

    const [showOptions , setShowOptions] = useState(false)

    return(
        <div className="postHeader">
           <img className="profilePic" src={profilePic} alt="" />
           <p className="userName" >{name}</p>
           <i className="bi bi-three-dots iconHover optionsStyle"
           onClick={() => setShowOptions(!showOptions)} ></i>
        {showOptions && (<Options/>)}
        </div>

    );
}

export default PostHeader;