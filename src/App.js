import React from "react";
import { Counter } from "./component/counter";
import A from "./a";
import B from "./add";
import C from "./color";
import D from "./like";

function App() {
  return (
    <div>
      <h1>My Counter App</h1>
      <A/>
      <B/>
      <Counter />
      <C t="Red Button" col="red"/>
      <C t="Green Button" col="green"/>
      <C t="Blue Button" col="blue"/>
      <D/>
    </div>
    
  )
}

export default App;