import './App.css';
import Deleting from './fetchingTopic/delete';
import FetchingGet from './fetchingTopic/get';
import PostingData from './fetchingTopic/post';
import Patching from './fetchingTopic/patch';
import UserList from './components/UserList';
import { PostsContext } from './context/PostsContext';
function App() {
  return (
    <div className="App">
     {/* <FetchingGet   /> */}
     {/* <PostingData    /> */}
     {/* <Patching   /> */}
     {/* <Deleting   /> */}
     {/* <getFetch  /> */}
     <PostsContext>
      <UserList  />
     </PostsContext>

    </div>
  );
}

export default App;
