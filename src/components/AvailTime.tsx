import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Box, Typography, Divider} from "@mui/material"
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import CoffeeIcon from '@mui/icons-material/Coffee';

export default function AvailTime({open, handleClose, availData} : {open:boolean, handleClose:Function, availData:AvailData}) {
    
    const DataRow = ({ icon, label, value, color = "text.primary" }: any) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
            {icon}
            <Box>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1 }}>
                    {label}
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 500, color: color }}>
                    {value}
                </Typography>
            </Box>
        </Box>
    )

    return (
        <Dialog open={open} onClose={() => handleClose()} fullWidth maxWidth="xs" PaperProps={{ sx: { borderRadius: 5, p: 2 } }}>
            <DialogTitle sx={{ fontWeight: 'bold', textAlign: 'center', fontSize: '1.4rem', color: '#1b5e20' }}>
                {availData.Dentist}
            </DialogTitle>
            
            <DialogContent>
                <Box sx={{ mt: 1 }}>
                    <DataRow 
                        icon={<CalendarMonthIcon fontSize="small" color="action" />} 
                        label="Appointment Date" 
                        value={availData.Date} 
                    />
                    <DataRow 
                        icon={<AccessTimeIcon fontSize="small" color="action" />} 
                        label="Working Hours" 
                        value={availData.Hours} 
                    />
                    <DataRow 
                        icon={<CoffeeIcon fontSize="small" color="action" />} 
                        label="Break Time" 
                        value={availData.Break} 
                    />

                    <Divider sx={{ my: 2, borderStyle: 'dashed' }} />

                    <Box sx={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center', mt: 2 }}>
                        <Box>
                            <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#2e7d32' }}>
                                {availData.Available}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">Available Slots</Typography>
                        </Box><br/>
                        <Box>
                            <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#d32f2f' }}>
                                {availData.Booked}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">Booked Slots</Typography>
                        </Box>
                    </Box>
                </Box>
            </DialogContent>

            <DialogActions sx={{ p: 3, pt: 1 }}>
                <Button 
                    fullWidth 
                    variant="contained"
                    onClick={() => handleClose()} 
                    sx={{ 
                        borderRadius: 3, 
                        py: 1.2, 
                        textTransform: 'none', 
                        fontWeight: 'bold',
                        bgcolor: '#2e7d32',
                        '&:hover': { bgcolor: '#1b5e20' }
                    }}
                >
                    Close
                </Button>
            </DialogActions>
        </Dialog>
    )
}
