
import { MY_SERVICES } from "../../constants/MyServices"
import { Link as ScrollLink } from 'react-scroll';
import Service from "./Service"
export default function Services() {
    return (
        <div id="services" className='grid grid-cols-1 md:grid-cols-2 md:grid-cols-[1fr_2fr] lg:grid-cols-[1fr_1fr] p-10 md:p-10 lg:p-30 pt-0 md:gap-2 lg:gap-20 gap-20'>
            <section className='flex md:gap-15 gap-8 flex-col '>
                <h1 className="text-5xl">My <span className='text-primary-500'>Services</span></h1>
                <p className="md:px-4">I build fast, user first web interfaces that blend elegant design with robust functionality.
                    Specializing in React, TypeScript, and responsive architecture for seamless cross device experiences.
                    From concept to deployment clarity, performance, and accessibility at every step.</p>
                <div className='bg-primary-500 text-light-500 hover:scale-105 duration-300 cursor-pointer px-6 font-bold w-50 rounded-4xl py-4'>
                    <ScrollLink to="projects-overview" smooth={true} duration={300} >View My Projects</ScrollLink>
                </div>
            </section>
            <section className="grid md:grid-cols-2 grid-cols-1 lg:gap-5 md:gap-2 gap-5 text-light-500 ">
                {MY_SERVICES.map((service, i) =>
                    <Service key={service.title} index={i} service={service} />
                )}
            </section>
        </div>
    )
}
