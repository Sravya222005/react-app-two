// import React ,{useState}from 'react'

// export default function MyUseStateEx() {
//     let [state,setState]=useState("Sravya");
//     let handleState=()=>{
//      setState("sravya Nomula");
//     }
//   return (
//     <div>
//         <h1>Using useState Hook </h1>
//         <h3>my Name is:{state}</h3>
//         <button onClick={handleState}>change</button>
      
//     </div>
//   )
// }


// import React ,{useState}from 'react'

// export default function MyUseStateEx() {
//     let [name,setName]=useState("Sravya");
//     // let handleState=()=>{
//     // //     if(name==="sravya"){
//     // //  setName("sravya Nomula");
//     // //     }
//     // //     else
//     // //         setName("sravya");
//     // // }
//   let handleState = () => {
//         name === "Sravya"
//             ? setName("Sravya Nomula")
//             : setName("Sravya");
//     }

//   return (
//     <div>
//         <h1>Using useState Hook </h1>
//         <h3>my Name is:{name}</h3>
//         <button onClick={handleState}>change</button>
      
//     </div>
//   )
// }



import React ,{useState}from 'react'

export default function MyUseStateEx() {
    let [like,setLike]=useState("🤍");
    // let handleState=()=>{
    //     if(name==="sravya"){
    //  setName("sravya Nomula");
    //     }
    //     else
    //         setName("sravya");
    // }
  let handleState = () => {
        like === "🤍"
            ? setLike("❤️")
            : setLike("🤍");
    }

  return (
    <div style={{backgroundColor:'black'}}>
        <h1>Using useState Hook </h1>
        <h3 style={{alignText:'center'}}>{like}</h3>
        <button onClick={handleState}>like</button>
      
    </div>
  )
}

