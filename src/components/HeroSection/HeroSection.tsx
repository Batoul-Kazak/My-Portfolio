import React from 'react'
import myImage from "./../../../public/images/me.png"
import { MY_CONTACTS } from '../../constants/MyContacts';

export default function HeroSection() {

    return (
        <div id='home' className={`md:py-30 justify-center md:mt-0 -mt-15 flex lg:w-[80%] md:text-start text-center flex-col-reverse md:gap-0 gap-10 md:flex-row py-20 place-content-center items-center dark:bg-dark-500 dark:text-light-500" bg-light-500 text-dark-500"} `}>
            <div className='flex flex-col gap-4 lg:gap-8 md:gap-4 md:pl-10 sm:pl-5 place-items-center md:place-items-start'>
                <h1 className='text-[2.9rem] md:mt-0 -mt-4 text-dark-500  dark:text-light-500 uppercase font-bold'>I am <span className='text-primary-500'>Batoul Kazak</span> </h1>
                <h2 className={`text-2xl  md:text-4xl  font-bold dark:text-secondary-400 text-secondary-500`}>Frontend Developer</h2>
                <h3 className='md:text-start text-xl md:text-2xl text-center text-primary-400'>Becholor Degree in Computer Science at Damascus University</h3>
                <p className='md:w-[75%] sm:w-[90%] sm:px-0 px-2 md:text-start md:text-xl text-center'>Crafting responsive, user-centric web experiences with React, TypeScript, and Tailwind CSS.
                    I solve real-world problems through clean code, intuitive design, and thoughtful project execution.</p>
                <div className='flex font-bold justify-between w-50'>
                    <a className='text-blue-700' href={MY_CONTACTS.github}>Github</a>
                    <a className='text-violet-700' href={MY_CONTACTS.gmail}>Gmail</a>
                    <a className='text-pink-700' href={MY_CONTACTS.linkedin}>Linkedin</a>
                </div>
            </div>
            <img src={myImage} alt="my-image" className=' lg:w-[65%] md:w-[50%] ' />
        </div>
    )
}
