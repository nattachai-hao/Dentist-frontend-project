export default async function ListDentist( { dentistJson } : { dentistJson : Promise<dentistJson>}) {
    
    const dentists = await dentistJson
    const dentistsData = dentists.data
    
    return(
         <>
        {
            dentistsData.map((dentist) => (
                <div className="!p-5 bg-gray-100 !m-2" key={dentist._id}>
                    <div className="text-sm text-blue-900">name: {dentist.name}</div>
                    <div className="text-sm text-blue-900">clinicAddress: {dentist.clinicAddress}</div>
                    <div className="text-sm text-blue-900">yearsOfExperience: {dentist.yearsOfExperience}</div>
                    <div className="text-sm text-blue-900">areaOfExpertise: {dentist.areaOfExpertise}</div>
                    <div className="text-sm text-blue-900">tel: {dentist.tel}</div>
                    <div className="text-sm text-blue-900">region: {dentist.region}</div>
                    <div className="text-sm text-blue-900">workingDays:</div>
                    {
                        dentist.workingDays.map((day,index) => (
                            <div className="text-sm text-blue-900" key={index}>{day}</div>
                        )) 
                    }
                    <div className="text-sm text-blue-900">startTime: {dentist.workingHours.startTime}</div>
                    <div className="text-sm text-blue-900">endTime: {dentist.workingHours.endTime}</div>
                    <div className="text-sm text-blue-900">breakStartTime: {dentist.workingHours.breakStartTime}</div>
                    <div className="text-sm text-blue-900">breakEndTime: {dentist.workingHours.breakEndTime}</div>
                </div>
            ))
        }
        </>
    )
}