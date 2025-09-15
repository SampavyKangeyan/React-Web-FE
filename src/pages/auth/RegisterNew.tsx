import React, {useState} from 'react'


interface FormData {
    firstName: string,
    lastName: string,
    email: string,
    gender: string,
    password: string,
    confirmPassword: string,
}

const RegisterNew = () => {
    const [formData,setFormData] = useState<FormData>({
        firstName:"",
        lastName:"",
        email:"",
        gender:"",
        password:"",
        confirmPassword:"",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const {name, value} = e.target;
        setFormData({...formData, [name]: value})
    };

    const [errors, setErrors] = useState<Partial<FormData>>({});
    
    const validate = (): boolean => {
        const newErrors: Partial<FormData> = {};
        if (!formData.firstName) newErrors.firstName = "First Name is required";
        if (!formData.lastName) newErrors.lastName = "Last Name is required";
        if (!formData.email) newErrors.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email is invalid";
        if (!formData.gender) newErrors.gender = "Gender is required";
        if (!formData.password) newErrors.password = "Password is required";
        else if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters";
        if (!formData.confirmPassword) newErrors.confirmPassword = "Confirm Password is required";
        else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };    

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            console.log("Form submitted successfully:", formData);
            alert("Registration successful!");
            setFormData({
                firstName:"",
                lastName:"",
                email:"",
                gender:"",
                password:"",
                confirmPassword:"",
            });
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
            <div 
                style={{ 
                    marginBottom: "10px", 
                    display: "flex", 
                    flexDirection: "column" 
                }}
            >
            <label>Password:</label>
            <input 
                type="password" 
                name="password" 
                value={formData.password} 
                onChange={handleChange} 
                autoComplete="new-password"
            />
            {errors.password && <small style={{ color: "red" }}>{errors.password}</small>}
            </div>
            <div 
                style={{ 
                    marginBottom: "10px", 
                    display: "flex", 
                    flexDirection: "column" 
                }}
            >
            <label>Confirm Password:</label>
            <input 
                type="password" 
                name="confirmPassword" 
                value={formData.confirmPassword} 
                onChange={handleChange} 
                autoComplete="new-password"
            />
            {errors.confirmPassword && <small style={{ color: "red" }}>{errors.confirmPassword}</small>}
            </div>
            <button type="submit">Register</button>
        </form>
        </div>
  )
}

export default RegisterNew
