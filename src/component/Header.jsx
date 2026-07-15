import { Link } from "react-router-dom";
import "./Header.css";
function Header() {
    return (
        <nav className="header">
            <Link to="/">Posts</Link>
            <Link to="/todo">Todo</Link>
            <Link to="/comments">Comments</Link>
            <Link to="/album">Album</Link>
            <Link to="/photo">Photo</Link>
            <Link to="/user">User</Link>
            <Link to="/home">TodoApi</Link>
        </nav>
    );
}
export default Header;