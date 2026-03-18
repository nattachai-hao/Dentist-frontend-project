export default async function getDentists() {
    const response = await fetch(`https://backend-project-nine-pi.vercel.app/api/v1/dentists`)

    if(!response.ok) {
        throw new Error("failed to fetch data")
    }

    return await response.json()
}