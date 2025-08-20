import React, { Component } from 'react'
import Children_Comp from './Children_Comp'

export default class Parent_Comp extends Component {
  render() {
    return (
      <div>
        hello
        Parent_Comp
        <Children_Comp/>
        </div>
    )
  }
}
