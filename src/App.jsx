import { Route, Routes } from "react-router-dom";
import Todo from "./page/Todo";
import Comments from "./page/Comments";
import Header from "./component/Header";
import Posts from "./page/Posts";
import Album from "./page/Album";
import Photo from "./page/Photo";
import User from "./page/User";
import Home from "./page/Home";
import Postdetails from "./page/Postdetails";
import Commentsdetails from "./page/Commentsdetails";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Posts />} />
        <Route path="/posts/:id" element={<Postdetails />} />
        <Route path="/todo" element={<Todo />} />
        <Route path="/comments" element={<Comments />} />
        <Route path="/album" element={<Album />} />
        <Route path="/photo" element={<Photo />} />
        <Route path="/user" element={<User />} />
        <Route path="/home" element={<Home />} />
        <Route path="/comments/:id" element={<Commentsdetails />} />
      </Routes>
    </>
  );
}

export default App;