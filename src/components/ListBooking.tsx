import deleteBooking from "@/libs/deleteBooking"

export default function ListBooking({bookingData, dispatchBooking, token}:{bookingData:booking[], dispatchBooking:Function, token:string}) {

    return (
        <>
            {
                bookingData.map((booking) => (
                    <div className="!p-5 bg-gray-100 !m-2" key={booking._id}>
                        <div className="text-sm text-blue-900">Date: {booking.apptDate}</div>
                        <div className="text-sm text-blue-900">dentist name: {booking.dentist.name}</div>
                        <div className="text-sm text-blue-900">dentist tel: {booking.dentist.tel}</div>
                        <div className="text-sm text-blue-900">dentist yearsOfExperience: {booking.dentist.yearsOfExperience}</div>
                        <div className="text-sm text-blue-900">dentist areaOfExpertise: {booking.dentist.areaOfExpertise}</div><br/>
                        <button 
                            className="px-4 py-2 text-sm font-medium text-white bg-red-500 rounded-lg hover:bg-red-600 active:bg-red-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
                            onClick={()=>{deleteBooking(token,booking._id); dispatchBooking({type: 'REMOVE_BOOKING', id: booking._id})}}
                        >
                            Delete Booking
                        </button>
                    </div>
                ))
            }
        </>
    )
}