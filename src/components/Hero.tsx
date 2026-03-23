// import Buddha from '../assets/Buddha.jfif'
import { PrimaryButton } from '../constants/PrimaryButton'

import light from '../assets/Buddha.jfif'

const BgStyle = {
        backgroundImage: `url(${light})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        width: '100%',
        height: '100%',
    };


export const Hero = () => {
  return (
    <div data-aos="zoom-in" data-aos-dalay="500" style={BgStyle} className="relative z-[-1]">
        <div className='max-w-6xl mx-auto py-16 sm:py-0 sm:px-5 md:px-5'>
            <div data-aos="fade-up" className="grid grid-col-1 sm:grid-cols-2 gap-4
            place-items-center min-h-[600px]">
                <div className="pr-10 space-y-7 sm:order-1">
                    <h1 className="text-6xl lg:pr-20 text-white">Fresh & Healthy Meal plan{' '} 
                            <span className='font text-cyan-400'>Delivery</span>{' '}in Minna</h1>
                    <p data-aos="fade-up" data-aos-dalay="300"
                    className='lg:pr-80 text-xl text-neutral-300'>
                        Delicious Meal Delivered to Your Door From $132.99 per week
                    </p>
                    <div data-aos="fade-up" data-aos-dalay="500">
                        <PrimaryButton 
                        label="Choose Your Meal Plan"/>
                    </div>
                </div>
                {/* <div className='relative z-30 order-1 sm:order-2'>
                    <img className='w-[350px] rounded-lg sm:scale-125 sm:translate-y-16' 
                    src={Buddha} alt='Food' />
                </div> */}
            </div>
        </div>

    </div>
  )
}
