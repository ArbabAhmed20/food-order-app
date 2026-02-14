"use client"

import React from 'react'
import Link from "next/link";
import styles from './page.module.css'


const links = [
    {
        id: 1,
        title: "Home",
        url: "/",
    },
    {
        id: 2,
        title: "Portfolio",
        url: "/portfolio",
    },
    {
        id: 3,
        title: "Blog",
        url: "/blog",
    },
    {
        id: 4,
        title: "About",
        url: "/about",
    },
    {
        id: 5,
        title: "Contacts",
        url: "/contacts",
    },
    {
        id: 6,
        title: "Dashboard",
        url: "/dashboard",
    },
];

const Navbar = () => {
    return (
        <div className={styles.navContainer}>
            <Link href="/" className={styles.logo}>DesignApp</Link>

            <div className={styles.links}>
                {links.map(link => (
                    <Link key={link.id} href={link.url} className={styles.link}>
                        {link.title}
                    </Link>
                ))}
                <button className={styles.logout} onClick={() => {
                    console.log("Logged out");
                }}>Logout
                </button>
            </div>
        </div>
    )
}
export default Navbar
