import React, { Component } from 'react'
import Children2 from './Children2';
interface state{
    id:number
    name:string
    price:number
    quantity:number
}
export default class Parent extends Component<object,state> {
    constructor(props:object) {
    super(props);
    this.state = {
       
        id: 1,
        name: "Bưởi ba roi",
        price: 12000,
        quantity: 6
      
    };
  }
  render() {
    return (
      <div>
        <Children2 product={this.state} />
      </div>
    )
  }
}
