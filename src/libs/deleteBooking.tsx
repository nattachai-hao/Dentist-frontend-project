export default async function deleteBooking(token:string, bookingId:string) {

    const response = await fetch(`https://backend-project-nine-pi.vercel.app/api/v1/appointments/${bookingId}`,{
        method:"DELETE",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
    })

    const status = await response.json();

    if(!response.ok) {
        throw new Error(status.message || "cannot delete booking")
    }
}