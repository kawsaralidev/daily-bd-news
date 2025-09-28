import user from '../../assets/user.png';
import { NavLink } from 'react-router';

const Navbar = () => {
  return (
    <div className="flex justify-between items-center mt-2">
      <div></div>
      <div className="nav flex gap-5 text-accent">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/career">Career</NavLink>
      </div>
      <div className="flex gap-2">
        <img src={user} alt="" />
        <button className="btn btn-primary px-7">Login</button>
      </div>
    </div>
  );
};

export default Navbar;
