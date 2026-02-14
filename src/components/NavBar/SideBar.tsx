import React from 'react'
import { Link as ScrollLink } from 'react-scroll';
import Curtain from './Curtain';
import { IoClose } from 'react-icons/io5';


export default function SideBar({ navbarLinks, setActiveLink, openSideBar, setOpenSideBar, activeLink }) {
    return (
        <nav className={`fixed top-0 pt-15 md:hidden right-0 bottom-0 z-1000 bg-primary-500/80 transition-all duration-750 ${openSideBar ? "translate-x-0" : "translate-x-100"} `}>
            <button className={`flex md:hidden absolute top-5 right-5 dark:text-light-500 text-dark-500"} `} onClick={() => setOpenSideBar(false)}>
                <IoClose className='text-xl border-1 border-white rounded-sm bg-primary-500/90 text-light-500 fixed z-1000 font-bold top-5 left-5' />
            </button>
            {navbarLinks.map(item => <ScrollLink
                key={item.href}
                to={item.href}
                smooth={false}
                duration={1000}
                onClick={() => setActiveLink(item.href)}
                className={` p-3 block w-full text-light-500 font-bold text-left transition-colors px-10 pt-10 duration-300 hover:bg-primary-500/90  cursor-pointer ${activeLink === item.href ? 'bg-secondary-500' : ''}`}
            >
                {item.label}
            </ScrollLink>)}

        </nav>
    )
}
