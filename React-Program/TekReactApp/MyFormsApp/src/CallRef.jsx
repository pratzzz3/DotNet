
import React, { Component } from 'react';

class MyCallRef extends React.Component {
  constructor(props) {
    super(props);
    this.callRef = React.createRef(); // step 1
    this.addingRefInput = this.addingRefInput.bind(this);
  }

  addingRefInput() {
    console.log(this.callRef.current.value);
    this.callRef.current.focus();
    // process the data
    // reset the controls
  }
  handleChange(){
    console.log(" Text: ", this.callRef.current.value)
    if(this.callRef.current.value != "James"){
        console.log("Invalid name");
        this.callRef.current.focus();
    }
  }

  // line 22 step 2, line 23, step 3 to call event handler
  // line 11 to manipulate any attribute associated with the particular element

  render() {
    return (
      <div>
        <h2>Adding Ref to DOM element</h2>
        <input type="text"  onChange= {this.handleChange} ref={this.callRef} /> {/* step 2 */}
        <input
          type="button"
          value="Add text input"
          onClick={this.addingRefInput}
        /> {/* step 3 */}
      </div>
    );
  }
}

export default MyCallRef;