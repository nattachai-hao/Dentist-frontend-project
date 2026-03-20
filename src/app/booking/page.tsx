"use client"
import { useEffect, useState } from "react"
import getDentists from "@/libs/getdentists"
import booking from "@/libs/booking"
import DateReserve from "@/components/DateReserve"
import { Dayjs } from "dayjs";
import { useSession } from "next-auth/react"

export default function BookingPage() {

    const [dentists, setDentists] = useState<any[]>([])
    const [selectedDentist, setSelectedDentist] = useState("")
    const [bookDate, setBookDate] = useState<string>("")
    const { data: session } = useSession()

    useEffect(() => {
        const fetchData = async () => {
            const data = await getDentists()
            setDentists(data.data) 
        }

        fetchData()
    }, [])

    const handleBooking = async () => {
        if (!selectedDentist || !bookDate) {
            alert("กรุณาเลือกหมอและวันที่ก่อน")
            return
        }

        if (!session?.user) {
            alert("กรุณา login ก่อน")
            return
        }

        try {
            await booking((session?.user as any).token, selectedDentist, bookDate)
            alert("จองสำเร็จ")
        } catch (err: any) {
            alert(err.message || "เกิดข้อผิดพลาดบางอย่าง");
        }
    }   

    return (
        <div className="max-w-md !mx-auto !mt-20 !p-6 bg-white rounded-xl shadow-lg border border-gray-100">
            <h1 className="text-2xl font-bold text-gray-800 !mb-6 text-center">Booking Appointment</h1>
                <div className="space-y-5">
                    <div className="flex flex-col">
                        <label className="text-sm font-medium text-gray-600 !mb-1">Select Dentist</label>
                        <select 
                        className="w-full p-2.5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block outline-none transition-all"
                        onChange={(e) => setSelectedDentist(e.target.value)}
                        value={selectedDentist}
                        >
                        <option value="">-- กรุณาเลือกหมอ --</option>
                        {
                            dentists.map((d) => (
                                <option key={d._id} value={d._id}>{d.name}</option>
                            ))
                        }
                        </select>
                    </div>

                    <div className="flex flex-col">
                        <label className="text-sm font-medium text-gray-600 !mb-1">Select Date & Time</label>
                        <div className="w-full">
                        <DateReserve 
                            onDateChange={(value: Dayjs | null) => {
                            if (value) {
                                const formattedDate = value.format("YYYY-MM-DDTHH:mm:ss.000") + "Z";
                                setBookDate(formattedDate);
                                // console.log("Date for API:", formattedDate); 
                            } else {
                                setBookDate("");
                            }
                            }}
                        />
                    </div>
                </div>
            <button onClick={handleBooking}
            className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold !py-3 !px-4 rounded-lg shadow-md hover:shadow-lg active:transform active:scale-[0.98] transition-all duration-150"
            >
            Confirm Booking
            </button>
            </div>
        </div>
    )
}