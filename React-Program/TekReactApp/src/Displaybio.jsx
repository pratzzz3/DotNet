
import React, { Component } from 'react';

class Displaybio extends Component {
  constructor() {
    super();
    this.state = { displayBio: true };
  }

  render() {
    const bio = this.state.displayBio ? (
      <div>
        <p>
          <h3>creating a stateful component using ES6 syntax..</h3>
        </p>
      </div>
    ) : null;

    return (
      <div>
        <h1>State rendered</h1>
        {bio}
      </div>
    );
  }
}

export default Displaybio;