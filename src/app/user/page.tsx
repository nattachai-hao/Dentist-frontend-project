import ListBooking from "@/components/ListBooking"
import getBooking from "@/libs/getBooking"
import { getServerSession } from "next-auth"
import { authOptions } from "../api/auth/[...nextauth]/authOptions"

export default async function User() {

    const session = await getServerSession(authOptions)
    if(!session || !(session?.user as any).token) return null

    const Bookings = getBooking((session.user as any).token,)

    return (
        <main className="!mt-15">
            <ListBooking bookingJson={Bookings}/>
        </main>
    )
}