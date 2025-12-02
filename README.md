# Redux Toolkit

The library greatly simplifies the configuration of the Redux store and offers a large variety of tools to ease state management. With Redux Toolkit, we can easily create reducer and related action creators using the createSlice function. The createSlice function's name parameter defines the prefix which is used in the action's type values. The initialState parameter defines the reducer's initial state. The reducers parameter takes the reducer itself as an object, of which functions handle state changes caused by certain actions. Redux Toolkit utilizes the Immer library with reducers created by createSlice function, which makes it possible to mutate the state argument inside the reducer. The createSlice function returns an object containing the reducer as well as the action creators defined by the reducers parameter. The reducer can be accessed by the noteSlice.reducer property, whereas the action creators by the noteSlice.actions property.

## Redux Thunk

Create action creators that return a function. This makes it possible to implement asynchronous action creators that first wait for some asynchronous operation to complete and only then dispatch the actual action. If an action creator returns a function, Redux automatically passes the Redux store's dispatch and getState methods as arguments to the returned function.

## Getting Started

- npm install
- npm run dev
- npm run server
