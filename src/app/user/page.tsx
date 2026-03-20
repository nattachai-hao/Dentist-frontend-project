"use client"
import ListBooking from "@/components/ListBooking"
import getBooking from "@/libs/getBooking"
// import { getServerSession } from "next-auth"
// import { authOptions } from "../api/auth/[...nextauth]/authOptions"
import { useSession } from "next-auth/react"
import { useEffect, useReducer, useState } from "react"

type BookingAction = 
    {type: 'SET_BOOKINGS', payload: booking[]} |
    {type: 'REMOVE_BOOKING', id: string}

function bookingReducer(state: booking[], action: BookingAction) {
    switch (action.type) {
        case 'SET_BOOKINGS' :
            return action.payload
        case 'REMOVE_BOOKING' :
            return state.filter((b)=>b._id!==action.id)
        default :
            return state;
    }
}

export default function User() {

    const [hasFetched, setHasFetched] = useState(false);
    const [bookings, dispatchBookings] = useReducer(bookingReducer,[])
    const {data:session} = useSession()
    const token = (session?.user as any).token
    

    useEffect(()=>{
        const fetchBooking = async () => {
            if(token && !hasFetched) {
                const data = await getBooking(token)
                dispatchBookings({type:'SET_BOOKINGS',payload:data.data})
                setHasFetched(true)
            }
        }
        fetchBooking()
    },[session,hasFetched])

    if(!session || !token) return null
    
    return (
        <main className="!mt-15">
            <ListBooking bookingData={bookings} dispatchBooking={dispatchBookings} token={token}/>
        </main>
    )
}