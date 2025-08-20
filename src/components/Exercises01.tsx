import React, { Component } from 'react'
interface  state{
    name:string
}
export default class Exercises01 extends Component<object,state> {
    constructor(props:object){
        super(props)
        this.state={
            name:`nguyen minh son`
        }
    }
  render() {
    return (
      <div>
       
        {this.state.name}
      </div>
    )
  }
}
