import { PrimaryButton } from "../constants/PrimaryButton"

import fruits from '../assets/grape.jfif'
import banana from '../assets/banana.jfif'
import apple from '../assets/Apple.jfif'
import orange from '../assets/orange.jfif'
import paye from '../assets/paye.jfif'

export const Banner = () => {
  return (
        <div>
            <div className="max-w-6xl py-14 relative mx-auto">
              <div className="relative z-20">
                <h1 data-aos="fade-up" data-aos-dalay="300"
                className="py-8 tracking-wider text-3xl font-semibold text-neutral-500 text-center">
                    Tast the Healthy Diffrence
                </h1>
                <div data-aos="fade-up" data-aos-dalay="500"
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-10">
                  <div>
                    <p>
                      {' '}
                      We Know that <span className="text-orange-500">time</span> is the Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                      Molestias illum quidem, repellat distinctio libero iure quia voluptates tempora dolores autem qui, 
                      atque totam porro quasi provident rerum non blanditiis at.
                    </p>
                  </div>
                </div>

                <div data-aos="fade-up" data-aos-dalay="500"
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-10">
                  <div></div>
                  <div>
                    <p>
                      {' '}
                      We Know that <span className="text-orange-500">time</span> is the Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                      Molestias illum quidem, repellat distinctio libero iure quia voluptates tempora dolores autem qui, 
                      atque totam porro quasi provident rerum non blanditiis at.
                    </p>
                  </div>
                </div>
              </div>

              <div data-aos="fade-up" data-aos-dalay="500" data-aos-offset="0"
              className="flex justify-center mt-10 sm:mt-14">
                  <PrimaryButton
                  label="Choose Your Meal Plan"/>
              </div>

              <div data-aos="fade-right"
              className="absolute top-12 -left-16 sm:botton-0 sm:left-0 opacity-50 sm:opacity-100">
                <img className="max-w-[100px]" src={fruits} alt="friuts" />
              </div>

              <div data-aos="fade-left"
              className="absolute -botton-16 -left-16 sm:botton-0 sm:left-0 opacity-50 sm:opacity-100">
                <img className="max-w-[100px]" src={banana} alt="friuts" />
              </div>

              <div data-aos="fade-left"
              className="absolute top-15 -right-16 sm:right-10 opacity-50 sm:opacity-50">
                <img className="max-w-[100px]" src={apple} alt="friuts" />
              </div>

              <div data-aos="fade-right"
              className="hidden sm:block absolute botton-0 right-0">
                <img className="max-w-[100px]" src={orange} alt="friuts" />
              </div>

              <div data-aos="zoom-in"
              className="absolute top-1/2 -translate-y-1/2 left-1/3 -translate-x-1/2 opacity-50 sm:opacity-100">
                <img className="max-w-[100px]" src={paye} alt="friuts" />
              </div>
            </div>
        </div>
  )
}