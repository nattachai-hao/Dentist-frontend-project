import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Box, Typography, Divider } from "@mui/material"
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import CoffeeIcon from '@mui/icons-material/Coffee';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import HistoryIcon from '@mui/icons-material/History';

export default function AvailTime({ open, handleClose, availData }: { open: boolean, handleClose: Function, availData: any }) {

    const DataRow = ({ icon, label, value }: any) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
            {icon}
            <Box>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1 }}>
                    {label}
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    {value}
                </Typography>
            </Box>
        </Box>
    )

    // Helper สำหรับ Slot Group (Available / Booked)
    const SlotGroup = ({ icon, title, slots, bgColor, color }: any) => {
        // จัดการกรณีไม่มีข้อมูล หรือข้อมูลเป็นค่าว่าง
        const slotList = slots && slots.trim() !== "" ? slots.split(',') : [];

        return (
            <Box sx={{ p: 2, bgcolor: bgColor, borderRadius: 3, mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                    {icon}
                    <Typography sx={{ fontWeight: 'bold', color: color, fontSize: '0.9rem' }}>
                        {title}
                    </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8 }}>
                    {slotList.length > 0 ? (
                        slotList.map((time: string, index: number) => (
                            <Box 
                                key={index} 
                                sx={{ 
                                    px: 1.2, py: 0.4, borderRadius: 1.5, 
                                    bgcolor: color, color: 'white', 
                                    fontSize: '0.75rem', fontWeight: 'bold',
                                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                                }}
                            >
                                {time.trim()}
                            </Box>
                        ))
                    ) : (
                        <Typography variant="caption" sx={{ color: 'text.secondary', fontStyle: 'italic' }}>
                            No slots found
                        </Typography>
                    )}
                </Box>
            </Box>
        );
    }

    return (
        <Dialog open={open} onClose={() => handleClose()} fullWidth maxWidth="xs" PaperProps={{ sx: { borderRadius: 5, p: 1 } }}>
            <DialogTitle sx={{ fontWeight: 'bold', textAlign: 'center', fontSize: '1.4rem', color: '#1b5e20', pb: 1 }}>
                {availData.Dentist}
            </DialogTitle>

            <DialogContent sx={{ pb: 0 }}>
                <Box sx={{ mt: 1 }}>
                    <DataRow icon={<CalendarMonthIcon fontSize="small" color="action" />} label="Date" value={availData.Date} />
                    <DataRow icon={<AccessTimeIcon fontSize="small" color="action" />} label="Working Hours" value={availData.Hours} />
                    <DataRow icon={<CoffeeIcon fontSize="small" color="action" />} label="Break Time" value={availData.Break} />

                    <Divider sx={{ my: 2, borderStyle: 'dashed' }} />

                    {/* Available Slots */}
                    <SlotGroup 
                        icon={<CheckCircleOutlineIcon sx={{ color: '#2e7d32', fontSize: 20 }} />}
                        title="Available Slots"
                        slots={availData.Available}
                        bgColor="#f1f8e9"
                        color="#2e7d32"
                    />

                    {/* Booked Slots */}
                    <SlotGroup 
                        icon={<HistoryIcon sx={{ color: '#d32f2f', fontSize: 20 }} />}
                        title="Booked Slots"
                        slots={availData.Booked}
                        bgColor="#fbe9e7"
                        color="#d32f2f"
                    />
                </Box>
            </DialogContent>

            <DialogActions sx={{ p: 3, pt: 1 }}>
                <Button 
                    fullWidth 
                    variant="contained" 
                    onClick={() => handleClose()} 
                    sx={{ borderRadius: 3, py: 1.2, fontWeight: 'bold', bgcolor: '#2e7d32', '&:hover': { bgcolor: '#1b5e20' } }}
                >
                    Close
                </Button>
            </DialogActions>
        </Dialog>
    )
}