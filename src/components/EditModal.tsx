"use client"
import { useState, useEffect } from "react"
import getDentists from "@/libs/getdentists"
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Box, Typography, MenuItem, Select, FormControl } from "@mui/material"
import { Dayjs } from "dayjs"
import DateReserve from "./DateReserve"
import editBooking from "@/libs/editBooking"

export default function EditModal({ open, handleClose, booking, token, dispatchBooking }: any) {

    const [newDate, setNewDate] = useState(booking.apptDate)
    const [newDentist, setNewDentist] = useState(booking.dentist._id)
    const [dentList, setDentList] = useState<dentist[]>([])

    const handleSave = async () => {
        await editBooking(token, booking._id, { apptDate: newDate, dentist: newDentist })
        const selectedDentist = dentList.find((d) => d._id === newDentist);
        dispatchBooking({ 
            type: 'UPDATE_BOOKING', 
            id: booking._id, 
            payload: { 
                apptDate: newDate,
                dentist: selectedDentist ? {
                    _id: selectedDentist._id,
                    name: selectedDentist.name,
                    yearsOfExperience: selectedDentist.yearsOfExperience,
                    areaOfExpertise: selectedDentist.areaOfExpertise,
                    tel: selectedDentist.tel,
                    id: selectedDentist._id 
                } : booking.dentist 
            }
        })
        handleClose()
    }

    useEffect(() => {
            const fetchData = async () => {
                const data = await getDentists()
                setDentList(data.data)
            }
            fetchData()
        }, [])
        
    return (
        <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs" PaperProps={{ sx: { borderRadius: 5, p: 2 } }}>
            <DialogTitle color="green" sx={{ fontWeight: 'bold', textAlign: 'center', fontSize: '1.5rem' }}>
                Edit Appointment
            </DialogTitle>
            <DialogContent>
                <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 3 }}>
                   <Box sx={{ px: 1 }}>
                        <Typography variant="caption" color="green" sx={{ fontWeight: 'bold', letterSpacing: 1, mb: 1, display: 'block' }}>
                            SELECT DENTIST
                        </Typography>
                        <FormControl fullWidth size="small">
                            <Select
                                value={newDentist}
                                onChange={(e) => setNewDentist(e.target.value)}
                                sx={{ borderRadius: 3, bgcolor: 'grey.50' }}
                            >
                                {dentList.map((d) => (
                                    <MenuItem key={d._id} value={d._id}>{d.name}</MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Box>
                    
                    <Box>
                        <Typography variant="caption" color="text.secondary" fontWeight="bold">SELECT NEW DATE</Typography>
                        <DateReserve
                            onDateChange={(value: Dayjs | null) => {
                            if (value) {
                                // const formattedDate = value.format();
                                const formattedDate = value.format("YYYY-MM-DDTHH:mm:ss.000") + "Z";
                                setNewDate(formattedDate)
                                // console.log("Date for API:", formattedDate); 
                            } else {
                                setNewDate(booking.apptDate);
                            }
                            }}
                        />
                    </Box>
                </Box>
            </DialogContent>
            <DialogActions sx={{ flexDirection: 'column', gap: 1, p: 3 }}>
                <Button 
                    fullWidth 
                    variant="contained" 
                    onClick={handleSave} 
                    sx={{ borderRadius: 3, py: 1.5, fontWeight: 'bold', fontSize: '1rem', bgcolor: '#1b5e20' }}
                >
                    Confirm Update
                </Button>
                <Button fullWidth onClick={handleClose} sx={{ color: 'text.secondary' }}>
                    Cancel
                </Button>
            </DialogActions>
        </Dialog>
    )
}