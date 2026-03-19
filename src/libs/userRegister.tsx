export default async function userRegister( nameUser:string , telephoneUser:string , emailUser:string , passwordUser:string) {
    const response = await fetch("https://backend-project-nine-pi.vercel.app/api/v1/auth/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            name: nameUser,
            telephone: telephoneUser,
            email: emailUser,
            password: passwordUser,
            role: "user"
        }),
    })

    const data = await response.json()

    if(!response.ok) {
        throw new Error(data.message || "Email address already in use");
    }

    return data
}