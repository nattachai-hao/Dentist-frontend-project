export default async function getBooking( token:string ) {
    const response = await fetch(`https://backend-project-nine-pi.vercel.app/api/v1/appointments`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
    })

    if(!response.ok) {
        throw new Error("failed to fetch data")
    }

    return await response.json()
}