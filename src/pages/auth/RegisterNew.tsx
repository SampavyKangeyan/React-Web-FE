import React, {useState} from "react";
import { registerUser } from "../../services/authAPI";

interface FormData {
    firstName: string,
    lastName: string,
    email: string,
    gender: string,
}

const RegisterNew = () => {
    const [formData,setFormData] = useState<FormData>({
        firstName:"",
        lastName:"",
        email:"",
        gender:"",
    });

    const [errors, setErrors] = useState<Partial<FormData>>({});
    const [message, setMessage] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const {name, value} = e.target;
        setFormData({...formData, [name]: value})
    };

    const validate = (): boolean => {
        const newErrors: Partial<FormData> = {};
        if (!formData.firstName) newErrors.firstName = "First Name is required";
        if (!formData.lastName) newErrors.lastName = "Last Name is required";
        if (!formData.email) newErrors.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email is invalid";
        if (!formData.gender) newErrors.gender = "Gender is required";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };    

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            console.log("Submitting payload:", formData);
            try { 
                const response = await registerUser(formData);
                alert(response.data.message || "Registration successful!");
                setMessage("Registration successful!");
                setFormData({
                    firstName:"",
                    lastName:"",
                    email:"",
                    gender:"",
                });
            } catch (error) {
                alert("Registration failed. Please try again.");
                setMessage("Registration failed");
            }
        }
    };


    return (
        <div style={{ maxWidth: "400px", margin: "auto", padding: "20px", border: "1px solid #ccc", borderRadius: "5px" }}>
        <h2>Register Now</h2>
        <form onSubmit={handleSubmit}>
            <div 
                style={{ 
                    marginBottom: "10px", 
                    display: "flex", 
                    flexDirection: "column" 
                    }}
            >
            <label>First Name:</label>
            <input 
                type="text" 
                name="firstName" 
                value={formData.firstName} 
                onChange={handleChange} 
            />
            {errors.firstName && <small style={{ color: "red" }}>{errors.firstName}</small>}
            </div>
            <div 
                style={{ 
                    marginBottom: "10px", 
                    display: "flex", 
                    flexDirection: "column" 
                }}
            >
            <label>Last Name:</label>
            <input 
                type="text" 
                name="lastName" 
                value={formData.lastName} 
                onChange={handleChange} 
            />
            {errors.lastName && <small style={{ color: "red" }}>{errors.lastName}</small>}
            </div>
            <div 
                style={{ 
                    marginBottom: "10px", 
                    display: "flex", 
                    flexDirection: "column" 
                }}
            >
            <label>Email:</label>
            <input 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange}
            />
            {errors.email && <small style={{ color: "red"}}>{errors.email}</small>}
            </div>
            <div 
                style={{ 
                    marginBottom: "10px", 
                    display: "flex", 
                    flexDirection: "column" 
                }}
            >   
            <label>Gender:</label>
            <select 
                name="gender" 
                value={formData.gender} 
                onChange={handleChange}
            >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
            </select>
            {errors.gender && <small style={{ color: "red" }}>{errors.gender}</small>}
            </div>
            <button type="submit">Register</button>
        </form>
        </div>
  )
}

export default RegisterNew