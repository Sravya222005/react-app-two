
import React ,{useState}from 'react'
import './Like.css';
export default function Like() {
    let [like,setLike]=useState("🤍");
    
  let handleState = () => {
        like === "🤍"
            ? setLike("❤️")
            : setLike("🤍");
    }

  return (
    <div className="main">
    <div className="card">
         <h1>React Like Button</h1>
        <h3>Show some love!</h3>
        <div className="love">
        <button onClick={handleState}>{like}</button>
      </div>
    </div>
    </div>
  )
}