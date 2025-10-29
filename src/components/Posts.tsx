import React, { Component } from "react";
import { connect } from "react-redux";

class Posts extends Component {
  createListPosts() {
    return this.props.posts?.map((post)=>{
        return(
            <div key={post.id} className="bg-blue-50 rounded-lg p-2 border border-blue-100 hover:bg-blue-100 hover:border-blue-200 cursor-pointer">
                <h1>{post.title}</h1>
                <p>{post.body}</p>
            </div>
        )
    })
  }

  render() {
   if(this.props.posts){
     return <div className="flex flex-col gap-5">
        {this.createListPosts()}
    </div>;
   }else{
     return <div className="flex flex-col gap-5">
        <p>No post available!.Click the button.</p>
    </div>;
   }
  }
}


function mapStateToProps(state){
    return{
        posts:state.posts
    }
}

export default connect(mapStateToProps)(Posts)