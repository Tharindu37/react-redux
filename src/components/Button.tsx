import { fetchPosts } from '../actions/postAction'
import { bindActionCreators, type Dispatch } from 'redux'
import { connect } from 'react-redux'
import { Component } from 'react'

interface ButtonProps {
  fetchPosts: () => void;
}


class Button extends Component<ButtonProps> {
  render() {
    return (
      <button onClick={()=>this.props.fetchPosts()} className='bg-blue-600 rounded-xl text-white px-4 py-2 shadow-lg hover:bg-blue-700 cursor-pointer'>Load Data</button>
    );
  }
}

function matchDispatchToProps(dispatch:Dispatch){
    return bindActionCreators({fetchPosts: fetchPosts}, dispatch)
}

// export default Button;
export default connect(null, matchDispatchToProps)(Button)
