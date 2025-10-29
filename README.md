### Core Concepts of Redux
#### Store
A single object that holds the entire application state
- like a big box containing all your data
#### Action
An object describing what happened
- {type: 'INCREMENT'}
#### Reducer
A pure function that decides how the state changes based on the action
- (state, action) => newState
#### Dispatch
The way to send (trigger) an action
- dispatch({type: 'INCREMENT'})
#### Selector
A function to read specific data from the store
- useSelector(state=>state.count)