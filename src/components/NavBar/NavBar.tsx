import React, { useState } from 'react'
import { Link as ScrollLink } from 'react-scroll';
import ThemeSwitcher from '../ThemeSwitcher/ThemeSwitcher';
import SideBar from './SideBar';
import Curtain from './Curtain';
import { GiHamburgerMenu } from 'react-icons/gi';

const navbarLinks = [
    { label: 'Home', href: 'home' },
    { label: 'Services', href: 'services' },
    { label: 'About Me', href: 'about-me' },
    { label: 'Projects Overview', href: 'projects-overview' },
    // { label: 'Contact', href: '#contact', type: "scroll" },
    // { label: 'All Projects', href: '/all-projects', type: "route" },
];

export default function NavBar() {
    const [activeLink, setActiveLink] = useState<string>('');
    const [openSideBar, setOpenSideBar] = useState(false);

    return (
        <div className={`bg-my-blue lg:px-20 md:px-5  justify-between fixed top-0 left-0 right-0 z-100 rounded-b-4xl flex gap-10 p-4  dark:bg-dark-500/70 dark:text-light-500 text-primary-500 bg-light-500/70  `}>
            <button className={`px-4 py-2 dark:text-dark-500 text-light-500 bg-primary-500  font-bold  rounded-full hover:scale-[1.05] duration-300 `}>
                <ScrollLink to="footer" smooth={true} duration={300} >Contact</ScrollLink>
            </button>
            <nav className='hidden md:flex lg:px-20 lg:gap-8 md:gap-1 font-bold flex-1 justify-center whitespace-nowrap'>
                {navbarLinks.map(item => {
                    return (<ScrollLink
                        key={item.href}
                        to={item.href}
                        smooth={true}
                        duration={300}
                        onClick={() => setActiveLink(item.href)}
                        className={` p-3 block w-full text-left transition-colors duration-300  cursor-pointer ${activeLink === item.href ? 'text-secondary-500 font-bold' : ''}`}
                    >
                        {item.label}
                    </ScrollLink>)
                })}
            </nav>
            <div className='flex gap-5 place-content-center place-items-center'>
                <ThemeSwitcher />
                <button className="flex md:hidden dark:text-light-500 text-dark-500" onClick={() => setOpenSideBar(true)}>
                    <GiHamburgerMenu className='text-2xl dark:text-light-500 text-primary-500' />
                </button>
            </div>

            <SideBar navbarLinks={navbarLinks} setActiveLink={setActiveLink} openSideBar={openSideBar} setOpenSideBar={setOpenSideBar} activeLink={activeLink} />
            {openSideBar && <Curtain setOpenSideBar={setOpenSideBar} />}
        </div>
    )
}
