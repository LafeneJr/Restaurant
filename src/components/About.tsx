import { FaUser } from 'react-icons/fa';
import sundrop from '../assets/sundrop.jpeg'

const BgStyle = {
        backgroundImage: `url(${sundrop})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        width: '100%',
        height: '100%',
    };

    
type AboutProps = {
  handleClick: () => void;
};

export const About: React.FC<AboutProps> = ({ handleClick }) => {
  return (
    <div style={BgStyle} className='py-10 rounded-t-lg'>
        <div className="max-w-6xl mx-auto mt-10 min-h-[400px] relative z-10">
            <h1 data-aos="fade"
            className="pb-10 tracking-wider text-3xl font-semibold text-neutral-700 text-center">
                About Us
            </h1>

            <div data-aos="fade"
            className='bg-white/80 p-8'>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
                Consequuntur perferendis quos ducimus architecto odit ipsam illum libero id provident possimus,
                magni voluptatum ratione quod quaerat aut, velit officiis? Pariatur, animi!
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
                Consequuntur perferendis quos ducimus architecto odit ipsam illum libero id provident possimus,
                magni voluptatum ratione quod quaerat aut, velit officiis? Pariatur, animi!
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
                Consequuntur perferendis quos ducimus architecto odit ipsam illum libero id provident possimus,
                magni voluptatum ratione quod quaerat aut, velit officiis? Pariatur, animi!
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
                Consequuntur perferendis quos ducimus architecto odit ipsam illum libero id provident possimus,
                magni voluptatum ratione quod quaerat aut, velit officiis? Pariatur, animi!
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
                Consequuntur perferendis quos ducimus architecto odit ipsam illum libero id provident possimus,
                magni voluptatum ratione quod quaerat aut, velit officiis? Pariatur, animi!
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
                Consequuntur perferendis quos ducimus architecto odit ipsam illum libero id provident possimus,
                magni voluptatum ratione quod quaerat aut, velit officiis? Pariatur, animi!
            <div className='pt-5 flex justify-center'>
                <button onClick={handleClick}
                    className="flex justify-center items-center gap-2
                    bg-cyan-400 text-lg text-white px-5 py-1
                    hover:scale-105 duration-300 rounded-sm">
                    <FaUser />
                    My Account
                </button>
            </div>
            </div>
        </div>
    </div>
  )
}
