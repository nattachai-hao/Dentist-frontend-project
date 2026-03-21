"use client"
import { TextField, Button } from "@mui/material";
import { useState } from "react";
import userRegister from "@/libs/userRegister";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react"

export default function Register() {

    const [name, setName] = useState("")
    const [tel, setTel] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const router = useRouter()

    const handleRegister = async () => {
        try {
            if (!name || !email || !password || !tel) {
                alert("กรอกข้อมูลให้ครบ")
                return
            }

            const res = await userRegister(name, tel, email, password)

            if (!res) throw new Error("Register failed")

            const result = await signIn("credentials", {
                email,
                password,
                redirect: false
            })

            if (result?.error) {
                alert("Login failed")
                return
            }

            router.push("/")

        } catch (err: any) {
            alert(err.message || "เกิดข้อผิดพลาดบางอย่าง")
        }
    }

    return (
        <main className="flex justify-center items-center min-h-screen !px-4">
            
            <div className="bg-white w-full max-w-md rounded-2xl shadow-xl !p-8 !space-y-6">

                {/* Title */}
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-green-700">Create Account</h1>
                    <p className="text-gray-500 text-sm">Register to book your dentist</p>
                </div>

                {/* Form */}
                <div className="!space-y-4">

                    <TextField
                        fullWidth
                        label="User Name"
                        variant="outlined"
                        onChange={(e) => setName(e.target.value)}
                    />

                    <TextField
                        fullWidth
                        label="Telephone"
                        variant="outlined"
                        onChange={(e) => setTel(e.target.value)}
                    />

                    <TextField
                        fullWidth
                        type="email"
                        label="Email"
                        variant="outlined"
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <TextField
                        fullWidth
                        type="password"
                        label="Password"
                        variant="outlined"
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                {/* Button */}
                <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    onClick={handleRegister}
                    sx={{
                        backgroundColor: "#16a34a",
                        "&:hover": { backgroundColor: "#15803d" },
                        borderRadius: "10px",
                        textTransform: "none",
                        fontSize: "16px"
                    }}
                >
                    Register
                </Button>

                {/* Footer */}
                <p className="text-center text-sm text-gray-500">
                    Already have an account?{" "}
                    <span 
                        className="text-green-600 cursor-pointer hover:underline"
                        onClick={() => router.push("/api/auth/signin")}
                    >
                        Sign in
                    </span>
                </p>

            </div>
        </main>
    )
}