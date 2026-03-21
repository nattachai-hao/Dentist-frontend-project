import { useState } from "react"
import { Card, CardContent, Typography, Button, Box, Chip } from "@mui/material"
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import deleteBooking from "@/libs/deleteBooking"
import EditModal from "@/components/editModal"

export default function ListBooking({ bookingData, dispatchBooking, token }: {
    bookingData: booking[],
    dispatchBooking: Function,
    token: string
}) {

    const [open, setOpen] = useState(false)
    const [currentBooking, setCurrentBooking] = useState<booking | null>(null)

    const handleEditClick = (booking: booking) => {
        setCurrentBooking(booking)
        setOpen(true)
    }

    const handleDeleteClick = (booking: booking) => {
        deleteBooking(token, booking._id)
        dispatchBooking({ type: 'REMOVE_BOOKING', id: booking._id })
    }

    return (
        <Box className="max-w-3xl !mx-auto !space-y-4 !px-4">

            {bookingData.map((booking: any) => {

                // const date = new Date(booking.apptDate)
                const [datePart, fullTimePart] = booking.apptDate.split('T');
                
                const timePart = fullTimePart.substring(0, 5);
                const [strHours, minutes] = timePart.split(':');

                let hours = parseInt(strHours);
                const ampm = hours >= 12 ? 'PM' : 'AM';

                hours = hours % 12;
                hours = hours ? hours : 12;

                const finalHours = String(hours).padStart(2, '0');

                const resultDate = `${datePart} ${finalHours}:${minutes} ${ampm}`;
                
                return (
                    <Card
                        key={booking._id}
                        sx={{
                            borderRadius: 4,
                            boxShadow: 3,
                            '&:hover': { boxShadow: 6 }
                        }}
                    >
                        <CardContent sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>

                            <Box>

                                <Typography variant="h6" fontWeight="bold" color="green">
                                    🦷 {booking.dentist.name}
                                </Typography>

                                <Typography variant="body2" color="text.secondary">
                                    📞 {booking.dentist.tel}
                                </Typography>

                                <Typography variant="body2" color="text.secondary">
                                    💼 {booking.dentist.yearsOfExperience} years experience
                                </Typography>

                                <Typography variant="body2" color="text.secondary">
                                    🎯 {booking.dentist.areaOfExpertise}
                                </Typography>

                                <Box className="mt-2">
                                    <Chip
                                        label={resultDate}
                                        sx={{ bgcolor: "#dcfce7", color: "#166534", fontWeight: "500" }}
                                    />
                                </Box>

                            </Box>

                            <Box className="flex gap-2 items-center">

                                <Button
                                    variant="contained"
                                    startIcon={<EditIcon />}
                                    onClick={() => handleEditClick(booking)}
                                    sx={{
                                        borderRadius: 2,
                                        bgcolor: '#16a34a',
                                        '&:hover': { bgcolor: '#15803d' }
                                    }}
                                >
                                    Edit
                                </Button>

                                <Button
                                    variant="outlined"
                                    color="error"
                                    startIcon={<DeleteIcon />}
                                    onClick={() => handleDeleteClick(booking)}
                                    sx={{ borderRadius: 2 }}
                                >
                                    Delete
                                </Button>

                            </Box>

                        </CardContent>
                    </Card>
                )
            })}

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