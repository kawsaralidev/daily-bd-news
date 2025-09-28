import { format } from 'date-fns';
import logo from '../../assets/logo.png';

const Header = () => {
  return (
    <div className="flex justify-center text-center ">
      <div>
        <img src={logo} alt="" />
        <p className=" text-semibold text-accent my-2">
          Journalism without fear and favour
        </p>
        <p className=" text-semibold text-accent mb-2">{format(new Date(),`eeee, MMMM MM, yyyy`)}</p>
        
      </div>
    </div>
  );
};

export default Header;
