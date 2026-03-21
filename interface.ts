interface dentist {
    _id: string,
    name: string,
    clinicAddress: string,
    yearsOfExperience: number,
    areaOfExpertise: string,
    tel: string,
    region: string,
    workingHours: workingDaysDentist,
    workingDays: [],
    appointmentDuration: number,
    __v: number
}

interface workingDaysDentist {
    startTime: string,
    endTime: string,
    breakStartTime: string,
    breakEndTime: string,
}
  
interface dentistJson {
    success: boolean,
    count: number,
    pagination: Object,
    data: dentist[]
}

interface bookingJson {
    success: boolean,
    count: number,
    data: booking[]
}

interface bookingDentist {
    _id: string,
    name: string,
    yearsOfExperience: number,
    areaOfExpertise: string,
    tel: string,
    id: string
}

interface booking {
    _id: string,
    apptDate: string,
    user: string,
    dentist: bookingDentist,
    createdAt: string,
    __v: string
}

interface AvailableTime {
    success: boolean,
    date: string,
    dayName: string,
    dentistName: string,
    workingHours: workingDaysDentist,
    appointmentDuration: number,
    availableSlots: [],
    bookedSlots: []
}

interface AvailData {
    Dentist: string,
    Date: string,
    Hours: string,
    Break: string,
    Available: string,
    Booked: string,
}