import React,{Component} from "react";
// import "./color.css";

class color extends Component{

constructor(props){
super(props)

this.state={c:"white"}
}

change = () =>{

if(this.state.c==="white"){
this.setState({c:this.props.col})
}
else{
this.setState({c:"white"})
}

}

render(){
return(

<button
onClick={this.change}
style={{backgroundColor:this.state.c}}
>

{this.props.t}

</button>

)
}

}

export default color;