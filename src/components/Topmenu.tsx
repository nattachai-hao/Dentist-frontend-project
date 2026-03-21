"use client"
import TopmenuItem from "./TopmenuItem"
import { useSession } from "next-auth/react"
import Link from "next/link"

export default function Topmenu() {

    const { data: session } = useSession()

    return(
        <div className="h-[50px] bg-green-900 fixed top-[0] left-[0] right-[0] z-[30] border-[0.1px] flex flex-row border-cyan-900">
                        
            {
                session? 
                (<>
                <TopmenuItem title="Home" link="/"/>
                <TopmenuItem title="My Booking" link="/user"/>
                <TopmenuItem title="Booking" link="/booking"/>
                <TopmenuItem title="Dentist" link="/dentist"/>
                <Link href="/api/auth/signout"><div className="flex items-center absolute right-0 h-full !px-5 text-gray-100 text-lg underline">Sign-Out</div></Link>
                </>) 
                : 
                (<>
                <TopmenuItem title="Home" link="/"/>
                <TopmenuItem title="Booking" link="/booking"/>
                <TopmenuItem title="Dentist" link="/dentist"/>
                <TopmenuItem title="Register" link="/register"/> 
                <Link href="/api/auth/signin"><div className="flex items-center absolute right-0 h-full !px-5 text-gray-100 text-lg underline">Sign-In</div></Link>
                </>)
            }
        </div>
    )
}