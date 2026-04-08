import React, { Component } from "react";

class StudentApp extends Component {
  constructor() {
    super();
    this.state = {
      Data: [
        { "name": "Abhishek" },
        { "name": "Saharsh" },
        { "name": "Ajay" }
      ]
    }
  }

  render() {
    return (
      <div>
        <StudentName></StudentName>
        <ul>
          {this.state.Data.map((item) => <List data={item} />)}
        </ul>
      </div>
    );
  }
}
class StudentName extends React.Component {
    render(){
        return(
            <div>
                <h1>Student name detail</h1>
            </div>
        )
    }
}

class List extends React.Component {
    render(){
        return(
            <u1>
                <l1>{this.props.data.name}</l1>
            </u1>
        )
    }
}

export default StudentApp;