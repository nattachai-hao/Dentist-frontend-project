export default async function ListDentist({ dentistJson }: { dentistJson: Promise<dentistJson> }) {

    const dentists = await dentistJson
    const dentistsData = dentists.data

    return (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            {
                dentistsData.map((dentist) => (
                    <div 
                        key={dentist._id} 
                        className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-5 border border-gray-100"
                    >
                        {/* Header */}
                        <div className="mb-3">
                            <h2 className="text-xl font-semibold text-green-700">
                                {dentist.name}
                            </h2>
                            <p className="text-sm text-gray-500">
                                {dentist.areaOfExpertise}
                            </p>
                        </div>

                        {/* Info */}
                        <div className="space-y-1 text-sm text-gray-700">
                            <p><span className="font-medium">📍 Clinic:</span> {dentist.clinicAddress}</p>
                            <p><span className="font-medium">📞 Tel:</span> {dentist.tel}</p>
                            <p><span className="font-medium">🌏 Region:</span> {dentist.region}</p>
                            <p><span className="font-medium">💼 Experience:</span> {dentist.yearsOfExperience} years</p>
                        </div>

                        {/* Working Days */}
                        <div className="mt-3">
                            <p className="text-sm font-medium text-gray-800 mb-1">🗓 Working Days</p>
                            <div className="flex flex-wrap gap-2">
                                {
                                    dentist.workingDays.map((day, index) => (
                                        <span 
                                            key={index}
                                            className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded-full"
                                        >
                                            {day}
                                        </span>
                                    ))
                                }
                            </div>
                        </div>

                        {/* Working Hours */}
                        <div className="mt-4 text-sm text-gray-700 border-t pt-3">
                            <p><span className="font-medium">⏰ Hours:</span> {dentist.workingHours.startTime} - {dentist.workingHours.endTime}</p>
                            <p><span className="font-medium">☕ Break:</span> {dentist.workingHours.breakStartTime} - {dentist.workingHours.breakEndTime}</p>
                        </div>
                    </div>
                ))
            }
        </div>
    )
}