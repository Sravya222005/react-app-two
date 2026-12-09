// import React, { Component } from 'react'

// export default class StateEx extends Component {
//     constructor(props){
//         super(props);
//         this.state={
//             name:"sravya"
//         };

//     }
//     handleName=()=>{
//         //this.state.name="Nomula Sravya"❌❌(it is not working)
//         this.setState({name:"sravya nomula"})
//     }
//   render() {
//     return (
//       <div>
//         <h1>StateEx</h1>
//         <h2>My name :{this.state.name}</h2>
//         <button onClick={this.handleName}>change name</button>
//       </div>
//     )
//   }
// }



//background process of props in class component
// import React, { Component } from 'react'

// export default class StateEx extends Component {
//   constructor(abc){
//     super(abc);
//     console.log("Parameter ",abc); //age=21
//     console.log("Props in instance " , this.props);//agw=21
//   }
//   render() {
//     return (
//       <div>
//         <h1>Age={this.props.age}</h1>
//       </div>
//     )
//   }
// }




import React, { Component } from 'react'

export default class StateEx extends Component {
  constructor(props){
    super(props);
    this.state={
      count:0,
    }
  }
  // handleIncrement=()=>{
  //   this.setState({count:this.state.count+1});
  // };
  // handleDecrement=()=>{
  //   this.setState({count:this.state.count-1});
  // };


   handleReset=()=>{
     this.setState({count:0});
  };
  render() {
    return (
      <div>
         <h1>Count:{this.state.count}</h1>
         <button onClick={()=>{
          this.setState({count:this.state.count+1})
         }}>Incerement</button> 


         <button onClick={()=>{
          if(this.state.count>0){
          this.setState({count:this.state.count-1})
         }}}>Decrement</button>   
         <button onClick={this.handleReset}>Reset</button>
      </div>
    )
  }
}


// // //storing data in variable instead of storing in state

// // import React, { Component } from 'react'

// // export default class StateEx extends Component {
// //   myState={
// //     count:0,
// //   };
// //   handleIncrement=()=>{
// //     this.myState.count=this.myState.count+1;
// //     console.log("Count =",this.myState.count);
// //   }
// //   render() {
// //     return (
// //       <div>
// //         <h1>COunt:{this.myState.count}</h1>
// //         <button onClick={this.handleIncrement}>Increment</button>
// //       </div>
// //     )
// //   }
// // }



// //fucntional component Doesn't supports state

// import React from 'react'

// export default function StateEx() {

//   let state={
//     count:0,
//   }
//   let handleIncrement=()=>{
//     state.count=state.count+1;
//     console.log(state.count);
//   };
//   return (
//     <div>
//     <h1>Count:{state.count}</h1>  
//     <button onClick={handleIncrement}>Increment</button>
//     </div>
//   )
// }

