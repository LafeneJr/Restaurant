import { FaBus } from "react-icons/fa"

export const Resourse = () => {
  return (
    <div className="w-full bg-black/10">
        <div className="max-w-6xl py-20 lg:mt-20 md:py-20 mx-auto">
            <h1 data-aos="fade"
            className="pb-16 tracking-wider text-3xl font-semibold text-neutral-500 text-center">
                Why Choose Us
            </h1>

            <div>
                <div data-aos="fade" data-aos-delay="300"
                className="grid grid-cols-2 md:grid-cols-4 gap-14 sm:gap-4">
                    <div className="text-center flex justify-center items-center flex-col gap-2 px-2">
                        <p className="text-neutral-700 font-medium">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        </p>
                        <p className="text-4xl rotate-90 text-neutral-600 text-center translate-x-3">....</p>
                        <FaBus className="text-4xl text-orange-600 rotate-180" />
                    </div>

                    <div className="text-center flex justify-center items-center flex-col gap-2 px-2">
                        <FaBus className="text-4xl text-cyan-500" />
                        <p className="text-4xl rotate-90 text-neutral-600 text-center translate-x-3">....</p>
                        <p className="text-neutral-700 font-medium">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        </p>
                    </div>

                    <div className="text-center flex justify-center items-center flex-col gap-2 px-2">
                        <p className="text-neutral-700 font-medium">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        </p>
                        <p className="text-4xl rotate-90 text-neutral-600 text-center translate-x-3">....</p>
                        <FaBus className="text-4xl text-orange-600 rotate-180" />
                    </div>

                    <div className="text-center flex justify-center items-center flex-col gap-2 px-2">
                        <FaBus className="text-4xl text-cyan-500" />
                        <p className="text-4xl rotate-90 text-neutral-600 text-center translate-x-3">....</p>
                        <p className="text-neutral-700 font-medium">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}
