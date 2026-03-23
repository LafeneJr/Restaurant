import { FaPhone } from "react-icons/fa"
import { IoLocationSharp } from "react-icons/io5"
import { MdEmail } from "react-icons/md"

export const Footer = () => {
  return (
    <div className="text-white mt-20">
        <div data-aos="fade-down"
        className="max-w-7xl bg-gradient-to-b from-orange-700 to-orange-900 rounded-t-3xl mx-auto">
            <h1 className="pb-10 tracking-wider text-3xl font-bold text-center">
                Contact Us
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-14 border-b-1 border-neutral-300 pb-6 max-w-6xl mx-auto">
                <div className="text-center space-y-4">
                    <div className="flex justify-center">
                        <IoLocationSharp className="text-4xl" />
                    </div>
                    <p className="text-white/80">House No10, Baba Mustapha Road,
                        <br /> Tunga, Minna, Niger State, Nigeria.
                    </p>
                </div>

                <div className="text-center space-y-4">
                    <div className="flex justify-center">
                        <MdEmail className="text-4xl" />
                    </div>
                    <p className="text-white/80">
                        Lafene070@gmail.com
                        <br/> Jckp4344@gmail.com 
                    </p>
                </div>

                <div className="text-center space-y-4">
                    <div className="flex justify-center">
                        <FaPhone className="text-4xl" />
                    </div>
                    <p className="text-white/80">
                    +234-708-267-9592 - Managers Cell <br/>
                    +234-810-560-5511 - Custormer Services <br/>
                    +234-814-779-2132 - Sales & Services
                    </p>
                </div>
            </div>

            <div className="flex justify-between gap-4 items-center max-w-6xl mx-auto text-white/80">
                <p>&copy; 2025. All rights reserved</p>
                <div className="flex items-center gap-6">
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms & Condition</a>
                </div>
            </div>
        </div>
    </div>
  )
}
