// // import React, { Component } from 'react'
// // import PropEx from './MyComponents/PropEx'
// // export default class App extends Component {
// //   render() {
// //     return (
// //       <div>
// //         <PropEx myName="Sravya" lastName="Nomula"/>
// //       </div>
// //     )
// //   }
// // }
// // import React, { Component } from 'react'
// // import PropEx, { NumberProp } from './MyComponents/PropEx'
// // import { ImageComp } from './MyComponents/PropEx'
// // export default class App extends Component {
// //   render() {
// //     return (
// //       <div>
// //         <ImageComp url=" https://plus.unsplash.com/premium_photo-1795250503030-73e4300873c5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"  alternative=" scene"/>
// //         <NumberProp luckNum={5}/>
// //       </div>
// //     )
// //   }
// // }


// // import React, { Component } from 'react'
// // import { FunctionComp,ObjComp } from './MyComponents/PropEx'

// // // let myObj={
// // //   name:"n.sravya",
// // //   age:22
// // // }
// // export default class App extends Component {
// //   render() {
// //     return (
// //       <div>
// //         {/* <FunctionComp myFun={()=>{
// //           alert("I am a function");
// //         }

// //         }
// //         /> */}

// //         {/* <ObjComp obj={myObj}/> */}
// //         {/* either we can create obj outside or inside the props */}
// //         <ObjComp obj={{name:"sravya" , age:22}}/>
// //       </div>
// //     );
// //   }
// // }

// // import React, { Component } from 'react'
// // import { ArrEx } from './MyComponents/PropEx'
// // let dryFruits=["groundnut", "pista" , "Almonds"];
// // export default class App extends Component {
// //   render() {
// //     return (
// //       <div>
// //         <ArrEx myArr={dryFruits}/>
// //       </div>
// //     )
// //   }
// // }


// //props using class component

// // import React, { Component } from 'react'
// // import { ClassCom } from './MyComponents/PropEx'

// // export default class App extends Component {
// //   render() {
// //     return (
// //       <div>
// //         <ClassCom name="sravya"/>
// //       </div>
// //     )
// //   }
// // }


// // import React, { Component } from 'react'
// // import { Task } from './MyComponents/PropEx'
// // export default class App extends Component {
// //   render() {
// //     return (
// //       <div className='main'>
// //         <Task  url="https://tse4.mm.bing.net/th/id/OIP._NUryv9TjmTOONJIALEWUAHaKf?r=0&pid=Api&h=220&P=0" name="Bahubali" rating={4.5}/>
// //          <Task  url="https://th.bing.com/th/id/OIP.Yq3ISWBa1FMSNmQIAwB0kwHaE8?w=242&h=190&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" name="Nenu local" rating={4.2}/>
// //           <Task  url="https://th.bing.com/th/id/OIP.1TxK35xMWCcLIR9JpxOt8gHaK3?w=204&h=300&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" name="Hi Nanna" rating={4.8}/>
// //           <Task  url="https://tse3.mm.bing.net/th/id/OIP.tnw9byV8Ay63q-81NTXZtwHaJQ?r=0&pid=Api&h=220&P=0" name="ninnu kori" rating={4.8}/>
// //           <Task  url="https://tse1.mm.bing.net/th/id/OIP._PtLDnTY7o0UBQx7573YWAHaEK?r=0&pid=Api&h=220&P=0" name="Amaran" rating={4.8}/>
// //       </div>
// //     )
// //   }
// // }




// //Accesing from array of elements
// // import React from 'react'
// // import { Task } from './MyComponents/PropEx'
// // let movies=[
// //   {url:"https://th.bing.com/th/id/OIP.1TxK35xMWCcLIR9JpxOt8gHaK3?w=204&h=300&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",name:"Bahubali",rating:4.5},
// //    {url:"https://th.bing.com/th/id/OIP.Yq3ISWBa1FMSNmQIAwB0kwHaE8?w=242&h=190&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",name:"nenu local",rating:4.1},
// //     {url:"https://tse4.mm.bing.net/th/id/OIP._NUryv9TjmTOONJIALEWUAHaKf?r=0&pid=Api&h=220&P=0",name:"Hi nanna",rating:5}
// // ]
// // export default function App() {
// //   return (
// //     <div className='main'>
// //       <Task
// //       url={movies[0].url}
// //       name={movies[0].name}
// //       rating={movies[0].rating}
      
// //       />
// //       <Task
// //       url={movies[1].url}
// //       name={movies[1].name}
// //       rating={movies[1].rating}
      
// //       />
// //       <Task
// //       url={movies[2].url}
// //       name={movies[2].name}
// //       rating={movies[2].rating}
      
// //       />
      
// //     </div>
// //   )
// // }




// import React from 'react'
// import { Movies } from './MyComponents/Movies'
// let movies=[
//   {url:"https://th.bing.com/th/id/OIP.1TxK35xMWCcLIR9JpxOt8gHaK3?w=204&h=300&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",name:"Hi nanna",rating:4.5},
//    {url:"https://th.bing.com/th/id/OIP.Yq3ISWBa1FMSNmQIAwB0kwHaE8?w=242&h=190&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",name:"nenu local",rating:4.1},
//     {url:"https://tse4.mm.bing.net/th/id/OIP._NUryv9TjmTOONJIALEWUAHaKf?r=0&pid=Api&h=220&P=0",name:"Bahubali",rating:5},
//      {url:"https://tse2.mm.bing.net/th/id/OIP.8-kab5DT4EDvI99Dv0MOgwHaLH?r=0&pid=Api&h=220&P=0",name:"summer Holidays",rating:4.1},
//       {url:"https://tse3.mm.bing.net/th/id/OIF.3CyeSOqPuaIrU2YerwKU1g?r=0&pid=Api&h=220&P=0",name:"Rukmini",rating:3.7},
//        {url:"https://tse3.mm.bing.net/th/id/OIP._LvSswQu_sDcVSzTnFblowHaIF?r=0&pid=Api&h=220&P=0",name:"Ranabali",rating:3.9},
//         {url:"https://tse1.mm.bing.net/th/id/OIP.Fv2sCX4dRysY1WwmwrCdGgHaJ4?r=0&pid=Api&h=220&P=0",name:"Ninnu kori",rating:4.7},
//          {url:"https://tse4.mm.bing.net/th/id/OIP.tYeizflJoH1NBbeCzQcPPgHaLH?r=0&pid=Api&h=220&P=0",name:"Jersey",rating:4.9},
// ]
// export default function App() {
//   return (
//     <div className='main'>
//      {movies.map((cv,index)=>{
//       return <Movies url={cv.url} name={cv.name} rating={cv.rating} number={index + 1}/>
//      })}
      
//     </div>
//   )
// }


// import React from 'react'
// import CountEx from './MyComponents/CountTask'
// export default function App() {
//   return (
//     <div>
//       <CountEx/>
//     </div>
//   )
// }
// import React from 'react'
// import MyUseStateEx from './MyHooks/MyUseStateEx'
// export default function App() {
//   return (
//     <div>
//       <MyUseStateEx />
//     </div>
//   )
// }

import React from 'react'
import Like from './MyHooks/LikeTask'
export default function App() {
  return (
    <div>
      <Like/>
    </div>
  )
}







