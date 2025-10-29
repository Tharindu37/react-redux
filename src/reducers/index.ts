import { combineReducers } from "redux";
import PostsReducer from './reducer-posts';
import PostReducer from './reducer-selectedPost'

const rootReducer = combineReducers({
    posts:PostsReducer,
    post:PostReducer
})

export default rootReducer;