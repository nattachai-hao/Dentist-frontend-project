export default async function editBooking(token:string, bookingId:string, payload:{apptDate:string, dentist:string}) {

    const response = await fetch(`https://backend-project-nine-pi.vercel.app/api/v1/appointments/${bookingId}`,{
        method:"PUT",
        headers: {
            "Content-Type" : "application/json",
            Authorization : `Bearer ${token}`,
        },
        body: JSON.stringify(payload)
    })

    const data = await response.json();
    
    if(!response.ok) {
        throw new Error(data.message || "cannot edit booking")
    }

    return data
}