import React, { Component } from "react";

export class Counter extends Component {

  constructor(props) {
    super(props);
    this.state = { click: 0 };
  }

  increment = () => {
    this.setState({ click: this.state.click + 1 });
  };

  decrement = () => {
    this.setState({ click: this.state.click - 1 });
  };

  reseting = () => {
    this.setState({ click: 0 });
  };

  render() {
    return (
      <div>
        <h3>Click, {this.state.click} times</h3>

        <button onClick={this.increment}>Increment</button>
        <button onClick={this.decrement}>Decrement</button>
        <button onClick={this.reseting}>Reset</button>
      </div>
    );
  }
}