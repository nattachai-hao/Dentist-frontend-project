export default async function booking(token:string,dentistsID:string,date:string) {

    const response = await fetch(`https://backend-project-nine-pi.vercel.app/api/v1/dentists/${dentistsID}/appointments`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
            apptDate: date,
        }),
    })

    const data = await response.json();

    if(!response.ok) {
        throw new Error(data.message || "เกิดข้อผิดพลาดในการจอง");
    }

    return data
}