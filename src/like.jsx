import React,{Component} from "react";

class like extends Component{

constructor(props){
super(props)

this.state={
c:0,
t:"Like"
}

}

change = () =>{

if(this.state.t==="Like"){
this.setState({
c:this.state.c+1,
t:"Unlike"
})
}
else{
this.setState({
c:this.state.c-1,
t:"Like"
})
}

}

render(){
return(

<div>

<button onClick={this.change}>
{this.state.t}
</button>

<p>{this.state.c}</p>

</div>

)
}

}

export default like;