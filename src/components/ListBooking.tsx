import { useState } from "react"
import { Card, CardContent, Typography, Button, Box, Divider } from "@mui/material"
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import deleteBooking from "@/libs/deleteBooking"
import EditModal from "@/components/editModal"

export default function ListBooking({bookingData, dispatchBooking, token}:{bookingData:booking[], dispatchBooking:Function, token:string}) {

    const [open, setOpen] = useState(false)
    const [currentBooking, setCurrentBooking] = useState<booking | null>(null)

    const handleEditClick = (booking:booking) => {
        setCurrentBooking(booking)
        setOpen(true)
    }

    const handleDeleteClick= (booking:booking) => {
        deleteBooking(token,booking._id); 
        dispatchBooking({type: 'REMOVE_BOOKING', id: booking._id})
    }
    
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {bookingData.map((booking: any) => (
                <Card key={booking._id} variant="outlined" sx={{ borderRadius: 4 }}>
                    <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Box>
                            <Typography color="primary" variant="h6" fontWeight="bold">Date: {booking.apptDate}</Typography>
                            <Typography variant="body1">Dentist: {booking.dentist.name}</Typography>
                            <Typography variant="body2" color="text.secondary">Tel: {booking.dentist.tel}</Typography>
                            <Typography variant="body2" color="text.secondary">yearsOfExperience: {booking.dentist.yearsOfExperience}</Typography>
                            <Typography variant="body2" color="text.secondary">areaOfExpertise: {booking.dentist.areaOfExpertise}</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                            <Button 
                                variant="contained" 
                                startIcon={<EditIcon />} 
                                onClick={ () => handleEditClick(booking) }
                                sx={{ borderRadius: 2, bgcolor: '#1976d2' }}
                            >
                                Edit
                            </Button>
                            <Button 
                                variant="outlined" 
                                color="error" 
                                startIcon={<DeleteIcon />} 
                                onClick={ () => handleDeleteClick(booking) }
                                sx={{ borderRadius: 2 }}
                            >
                                Delete
                            </Button>
                        </Box>
                    </CardContent>
                </Card>
            ))}

            {currentBooking && (
                <EditModal 
                    open={open} 
                    handleClose={() => setOpen(false)} 
                    booking={currentBooking} 
                    token={token} 
                    dispatchBooking={dispatchBooking}
                />
            )}

            </Box>
    )
}