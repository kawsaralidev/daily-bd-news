import swimImg from '../../../src/assets/swimming.png';
import classImg from '../../../src/assets/class.png';
import playImg from '../../../src/assets/playground.png';

const Qzone = () => {
  return (
    <div className="bg-base-200 p-3 ">
      <h1 className="font-bold mb-3">Find us on</h1>
     <div className='flex items-center justify-center'>
         <div className="space-y-3  ">
        <img src={swimImg} alt="" />
        <img src={classImg} alt="" />
        <img src={playImg} alt="" />
      </div>
     </div>
    </div>
  );
};

export default Qzone;
