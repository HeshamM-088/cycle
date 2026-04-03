import { IoLogIn } from "react-icons/io5";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="w-full py-2 px-[2em]">
      <ul className="w-full flex justify-evenly items-center">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/contact">Contact</Link>
        </li>
        <li>
          <Link to="/products">Products</Link>
        </li>
        <li>
          <Link to="/login">
            <IoLogIn className="text-2xl " />
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Header;
