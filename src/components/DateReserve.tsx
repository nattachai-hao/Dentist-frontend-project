"use client"
import { DateTimePicker } from "@mui/x-date-pickers"
import { LocalizationProvider } from "@mui/x-date-pickers"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"
import { Dayjs } from "dayjs"
import { useState } from "react"

// นำเข้า plugin เพื่อจัดการเรื่อง timezone
import dayjs from "dayjs"
import utc from "dayjs/plugin/utc"
import timezone from "dayjs/plugin/timezone"

// เรียกใช้งาน plugin
dayjs.extend(utc)
dayjs.extend(timezone)

// ตั้งค่า default timezone เป็นของไทย
dayjs.tz.setDefault("Asia/Bangkok")

export default function DateReserve({ onDateChange }: { onDateChange: (value: Dayjs | null) => void }) {

    const [reserveDate, setReserveDate] = useState<Dayjs | null>(null)

    const handleChange = (newValue: Dayjs | null) => {
        setReserveDate(newValue)
        
        if (newValue) {
            onDateChange(newValue) 
            // console.log("Selected Date (Local):", newValue.format("YYYY-MM-DD HH:mm A"))
        } else {
            onDateChange(null)
        }
    }

    return (
        <div>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DateTimePicker
                    label="จองวันที่และเวลา"
                    value={reserveDate}
                    onChange={handleChange}
                    format="DD/MM/YYYY hh:mm A"
                    ampm={true}
                    slotProps={{
                        textField: {
                            size: "medium",
                            fullWidth: true,
                            className: "bg-gray-50 rounded-lg"
                        }
                    }}
                />
            </LocalizationProvider>
        </div>
    )
}