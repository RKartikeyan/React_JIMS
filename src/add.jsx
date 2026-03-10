import React,{Component} from "react";

class add extends Component{

state={x:5,y:7}

addd(){
return this.state.x + this.state.y
}

render(){
return(
<div>
<h1>{this.props.t}</h1>
<p>Sum = {this.addd()}</p>
</div>
)
}
}

add.defaultProps={
t:"Addition"
}

export default add;