import React, { Component } from 'react'
interface state{
    id:number
    name:string
    date:string
    live:string
}
export default class Exercise02 extends Component<object,state> {
    constructor(props:object){
        super(props)
        this.state={
            id:1,
            name:`nam`,
            date:`1/1/2000`,
            live:`ha dong, ha noi`
        }
    }
  render() {
    return (
      <div>
        <div>{this.state.id}</div>
        <div>{this.state.name}</div>
        <div>{this.state.date}</div>
        <div>{this.state.live}</div>
      </div>
    )
  }
}
