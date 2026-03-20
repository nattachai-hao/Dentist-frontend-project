export default async function getAvailableTime(dentistId : string, date : string, token : string) {
    
    const response = await fetch(`https://backend-project-nine-pi.vercel.app/api/v1/dentists/${dentistId}/available-slots?date=${date}`,{
        method:"GET",
        headers: {
            "Content-Type" : "application/json",
            Authorization : `Bearer ${token}`,
        },
    })

    const data = await response.json();
    
    if(!response.ok) {
        throw new Error(data.message || "cannot fetch Data")
    }

    return data
}