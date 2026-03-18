export default async function ListBooking({ bookingJson } : { bookingJson : Promise<bookingJson>}) {
    
    const bookings = await bookingJson
    const bookingdata = bookings.data
    
    return (
        <>
            {
                bookingdata.map((booking) => (
                    <div className="!p-5 bg-gray-100 !m-2" key={booking._id}>
                        <div className="text-sm text-blue-900">Date: {booking.apptDate}</div>
                        <div className="text-sm text-blue-900">dentist name: {booking.dentist.name}</div>
                        <div className="text-sm text-blue-900">dentist tel: {booking.dentist.tel}</div>
                        <div className="text-sm text-blue-900">dentist yearsOfExperience: {booking.dentist.yearsOfExperience}</div>
                        <div className="text-sm text-blue-900">dentist areaOfExpertise: {booking.dentist.areaOfExpertise}</div>
                    </div>
                ))
            }
        </>
    )
}