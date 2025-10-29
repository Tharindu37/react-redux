import React, { Component } from "react";
import { connect } from "react-redux";

class Post extends Component {
  createPost() {
    return (
      <>
        <h1>{this.props?.post.title}</h1>
        <p>{this.props?.post.body}</p>
      </>
    );
  }
  render() {
    if (this.props.post) {
      return (
        <div className="bg-green-50 border-green-100 p-2">
          {this.createPost()}
        </div>
      );
    } else {
      return (
        <div className="bg-green-50 border-green-100 p-2">
          <p>No post selected yet!</p>
        </div>
      );
    }
  }
}

function mapStateToProps(state) {
  return {
    post: state.post,
  };
}

export default connect(mapStateToProps)(Post);
