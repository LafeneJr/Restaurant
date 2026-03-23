import { FaCaretDown, FaUser } from 'react-icons/fa'
import lumi from '../assets/lumi.png'
import { dropItems, navItems } from '../constants'



type NavbarProps = {
  handleClick: () => void;
};

export const Navbar: React.FC<NavbarProps> = ({ handleClick }) => {
  return (
    <>
    <nav data-aos="fade" className="w-full bg-white shadow-sm">
        <div className="max-w-6xl mx-auto flex justify-between py-4 sm:py-3">
            <div className=''>
                <img className='w-[60px] h-[50px] rounded-lg'  src={lumi} alt='logo' />
            </div>
            <ul className='flex items-center space-x-5'>
                {navItems.map((items, index) => (
                    <li key={index}>
                        <a className='hidden md:inline-block hover:text-orange-700 text-lg font-semibold' href={items.href}>{items.label}</a>
                    </li>
                ))}

                <li className='md:block cursor-pointer group'>
                    <a className='inline-block hover:text-orange-400 text-lg font-semibold' href='#'>
                        <div className='flex items-center gap-[2px] py-2'>
                        Dropdown
                            <span>
                                <FaCaretDown className='group-hover:rotate-180 duration-300' />
                            </span>
                        </div>
                    </a>

                    <div className='absolute z-[9999]
                    hidden group-hover:block w-[200px]
                    bg-white text-black shadow-md p-2'>

                        <ul>
                            {dropItems.map((items, index) => (
                                <li key={index}>
                                    <a className='text-lg inline-block w-full
                                    rounded-md p-2 hover:bg-orange-500/20'
                                    href={items.href}>{items.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </li>

                <li>
                    <button  onClick={handleClick}
                    className="flex justify-center items-center gap-2
                            bg-cyan-400 text-lg text-white lg:px-5 px-2 py-1
                            hover:scale-105 duration-300 rounded-sm">
                            <FaUser />
                            My Account
                    </button>
                </li>
            </ul>
        </div>
    </nav>
    </>
  )
}
