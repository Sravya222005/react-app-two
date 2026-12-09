import React, { Component } from 'react'
import './Count.css';
export default class Ex extends Component {
  constructor(props){
    super(props);
    this.state={
      count:0,
    }
  }
  handleIncrement=()=>{
    this.setState({count:this.state.count+1});
  };
  handleDecrement=()=>{
    this.setState({count:this.state.count-1});
  };
   handleReset=()=>{
     this.setState({count:0});
  };
  render() {
    return (
       <div className="main-container">
        <div className="counter-box">
          <h2>Counter using State</h2>
          <h4>Current Count</h4>
          <h1>{this.state.count}</h1>
          <button className="increment" onClick={this.handleIncrement}>+ Increment</button>
          <button className="decrement" onClick={this.handleDecrement}>- Decrement</button>
          <button className="reset" onClick={this.handleReset}> ↻ Reset</button>
        </div>
      </div>
    )
  }
}
