"use client"
import { TextField, Button } from "@mui/material";
import { useState } from "react";
import userRegister from "@/libs/userRegister";
import userLogin from "@/libs/userLogin";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react"

export default function register() {

    const [ name , setName ] = useState<string>("")
    const [ tel , setTel ] = useState<string>("")
    const [ email , setEmail ] = useState<string>("")
    const [ password , setPassword ] = useState<string>("")
    const router = useRouter()

    const handleRegister = async () => {
        try {
            if (!name || !email || !password || !tel) {
                alert("กรอกข้อมูลให้ครบ")
                return
            }
            const res = await userRegister(name, tel, email, password)
            
            if (!res) {
                throw new Error("Register failed")
            }

            const result = await signIn("credentials", {
                email,
                password,
                redirect: false
            })

            if (result?.error) {
                alert("Login failed")
                return
            }

            console.log("Register success:", res)
            router.push("/")

        } catch (err: any) {
            alert(err.message || "เกิดข้อผิดพลาดบางอย่าง");
        }
    }

    return (
        <main className="flex flex-col items-center w-[100%] !space-y-4">
            <div className="text-3xl font-semibold !m-[10px] text-black ">Register</div>
            <div className="flex items-center">
                <label className="!mr-[10px] !mt-[20px]">User Name: </label>
                <TextField type="text" variant="standard" required name="UserName" label="UserName" placeholder="UserName" className="w-[200px]" onChange={(e) => {setName(e.target.value)}}/>
            </div>
            <div className="flex items-center">
                <label className="!mr-[10px] !mt-[30px]">Telephone: </label>
                <TextField type="tel" variant="standard" required name="Telephone" label="Telephone" placeholder="Telephone" className="w-[200px]" onChange={(e) => {setTel(e.target.value)}}/>
            </div>
            <div className="flex items-center">
                <label className="!mr-[10px] !mt-[30px]">Email: </label>
                <TextField type="email" variant="standard" required name="email" label="email" placeholder="email" className="w-[200px]" onChange={(e) => {setEmail(e.target.value)}}/>
            </div>
            <div className="flex items-center">
                <label className="!mr-[10px] !mt-[30px]">Password: </label>
                <TextField type="password" variant="standard" required name="password" label="password" placeholder="password" className="w-[200px]" onChange={(e) => {setPassword(e.target.value)}}/>
            </div>
            <div>
                <Button variant="contained" color="primary"  name="Book Venue"  type="button" onClick={handleRegister}>
                    register
                </Button>
            </div>
        </main>
    )
}