"use client"
import { useEffect, useState } from "react"
import getDentists from "@/libs/getdentists"
import booking from "@/libs/booking"
import DateReserve from "@/components/DateReserve"
import { Dayjs } from "dayjs";
import { useSession } from "next-auth/react"
import getAvailableTime from "@/libs/getAvailableTime"
import AvailTime from "@/components/AvailTime"

export default function BookingPage() {

    const [dentists, setDentists] = useState<any[]>([])
    const [selectedDentist, setSelectedDentist] = useState("")
    const [bookDate, setBookDate] = useState<string>("")
    const [Day, setDay] = useState<string>("")
    const { data: session } = useSession()

    const [open, setOpen] = useState(false)
    const [availData, setAvailData] = useState<AvailData | null>(null)

    useEffect(() => {
        const fetchData = async () => {
            const data = await getDentists()
            setDentists(data.data) 
        }
        fetchData()
    }, [])

    const handleBooking = async () => {
        if (!selectedDentist || !bookDate) {
            alert("Please select a doctor and date first.")
            return
        }

        if (!session?.user) {
            alert("Please login first.")
            return
        }

        try {
            await booking((session?.user as any).token, selectedDentist, bookDate)
            alert("Successfully reserved")
        } catch (err: any) {
            alert(err.message || "Something Wrong");
        }
    }

    const handleGetAvailableTime = async () => {
        if (!selectedDentist || !bookDate) {
            alert("Please select a doctor and date first.")
            return
        }

        if (!session?.user) {
            alert("Please login first.")
            return
        }

        try {
            const availableTime: AvailableTime = await getAvailableTime(
                selectedDentist, Day, (session?.user as any).token
            )

            // alert(
            //     `Dentist: ${availableTime.dentistName}
            //     Date: ${availableTime.date} (${availableTime.dayName})
            //     Hours: ${availableTime.workingHours.startTime} - ${availableTime.workingHours.endTime}
            //     Break: ${availableTime.workingHours.breakStartTime} - ${availableTime.workingHours.breakEndTime}
            //     Available: ${availableTime.availableSlots}
            //     Booked: ${availableTime.bookedSlots}`
            // )
            if(availableTime.workingHours){
                setAvailData({
                Dentist: `${availableTime.dentistName}`,
                Date: `${availableTime.date} (${availableTime.dayName})`,
                Hours: `${availableTime.workingHours.startTime} - ${availableTime.workingHours.endTime}`,
                Break: `${availableTime.workingHours.breakStartTime} - ${availableTime.workingHours.breakEndTime}`,
                Available: `${availableTime.availableSlots}`,
                Booked: `${availableTime.bookedSlots}`
                })
                setOpen(true)
            }
            else{
                alert(`This dentist doesn't work on this day`)
            }
            

            

        }
        catch (err: any) {
            alert(err.message || "Something Wrong");
        }
    }

    return (
        <main className="flex justify-center items-center min-h-screen !px-4">
            
            <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8 !space-y-6">

                <div className="text-center">
                    <h1 className="text-3xl font-bold text-green-700">
                        Book Appointment
                    </h1>
                    <p className="text-gray-500 text-sm">
                        Choose your dentist and time
                    </p>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600">
                        Select Dentist
                    </label>
                    <select
                        className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-green-500 outline-none"
                        onChange={(e) => setSelectedDentist(e.target.value)}
                        value={selectedDentist}
                    >
                        <option value="">-- Select Dentist --</option>
                        {
                            dentists.map((d) => (
                                <option key={d._id} value={d._id}>
                                    {d.name}
                                </option>
                            ))
                        }
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600">
                        Select Date & Time
                    </label>
                    <DateReserve
                        onDateChange={(value: Dayjs | null) => {
                            if (value) {
                                // const formattedDate = value.format();
                                const formattedDate = value.format("YYYY-MM-DDTHH:mm:ss.000") + "Z";
                                setBookDate(formattedDate)
                                setDay(value.format("YYYY-MM-DD"))
                            } else {
                                setBookDate("")
                                setDay("")
                            }
                        }}
                    />
                </div>

                <div className="space-y-3">

                    <button
                        onClick={handleGetAvailableTime}
                        className="w-full bg-white border border-green-600 text-green-600 py-3 rounded-lg hover:bg-green-100 transition"
                    >
                        Check Available Time
                    </button>

                    <button
                        onClick={handleBooking}
                        className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 shadow-md hover:shadow-lg transition"
                    >
                        Confirm Booking
                    </button>

                </div>

            </div>
            {
            availData && (<AvailTime
                open={open} 
                handleClose={()=>setOpen(false)} 
                availData={availData}/>)
            }
        </main>
    )
}