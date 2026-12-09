// import React from 'react'

// export default function PropEx(props) {
//   return (
//     <div>
// //       <h1>Welcome to props</h1>
// //       <h3>My Name is {props.myName}</h3>
// //       <h3>My lastName is {props.lastName}</h3>
// //     </div>
// //   );
// // }

// // function ImageComp(props){
// //   return(
// //     <div>
// //       <img src={props.url} alt={props.alternative}/>
// //     </div>
// //   );
// // }
// // export {ImageComp}


// // function NumberProp (props) {
// //   return (
// //     <div>
// //       <h1>my Lucky Number={props.luckNum}</h1>
// //     </div>
// //   );
// // }
// // export {NumberProp};






// // function FunctionComp(propsFun) {
// //   return (
// //     <div>
// //       <h1>Diaplay function</h1>
// //       <button onClick={propsFun.myFun}>click me..</button>
// //       {/* //<h1>{propsFun.myFun()}</h1>  */}
// //     </div>
// //   )
// // };


// // function ObjComp(props){
// //   return(
// //     <>
// //     <h1>Object details</h1>
// //     {/* <h2>NAME:{props.obj.name}</h2> */}
// //     {JSON.stringify(props.obj)}
// //     </>
// //   )
// //   ;
// // }
// // export {FunctionComp,ObjComp};




// //  function ArrEx(props) {
// //   return (
// //     <div>
// //       <h1>I amm Arr</h1>
// //       {props.myArr.map((cv,i,arr) =>{
// //         return <h3>{cv}</h3>
// //       })
// //     };
// //     </div>
// //   )
// // }
// // export{ArrEx};

// //accessing props with class components

// // import React, { Component } from 'react'

//  class ClassCom extends Component {
//   render() {
//     return (
//       <div>
//         <h1>Accessing props in class comp</h1>
//         <p>Name:{this.props.name}</p>
//       </div>
//     )
//   }
// }
// export {ClassCom};


import React, { Component } from 'react'
import './props.css'
function Task(movie) {

    return (
      <div>
        <div className='card'>
          <img src={movie.url}alt="Bahubali"/>
          <h2>Movie:{movie.name}</h2>
          <h4>Rating:{movie.rating}⭐</h4>
        </div>
      </div>
    )
  }
export {Task};





