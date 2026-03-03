import React, { useState } from 'react';
import { Button, Card, Select, message, Divider } from 'antd';
import { Typography, Container, Box, TextField } from '@mui/material';
import { Google as GoogleIcon } from '@mui/icons-material';
import { useNavigate, Link } from 'react-router-dom';
import { auth, db } from '../firebase'; 
import { signInWithPopup, GoogleAuthProvider, createUserWithEmailAndPassword } from "firebase/auth";
// getDoc va getDoc funksiyalarini import ro'yxatiga qo'shdik
import { collection, setDoc, doc, getDoc } from "firebase/firestore"; 

const Register = () => {
    const [loading, setLoading] = useState(false);
    const [issue, setIssue] = useState(null);
    const navigate = useNavigate();

    const saveAndRedirect = async (userData, selectedIssue) => {
        try {
            const userRef = doc(db, "users", userData.uid);
            const userSnap = await getDoc(userRef); // Endi getDoc aniqlangan

            if (!userSnap.exists()) {
                await setDoc(userRef, {
                    uid: userData.uid,
                    name: userData.name,
                    email: userData.email,
                    phone: userData.phone || "Kiritilmagan",
                    method: userData.method,
                    issue: selectedIssue,
                    status: "Yangi",
                    plan: "free",
                    createdAt: new Date().toLocaleString()
                });
            }
            navigate('/quiz'); 
        } catch (error) {
            console.error("Saqlashda xatolik:", error);
            message.error("Ma'lumotlarni bazaga saqlashda xatolik!");
        }
    };

    const handleGoogleAuth = async () => {
        if (!issue) return message.error("Iltimos, muammoni tanlang!");
        
        setLoading(true);
        const provider = new GoogleAuthProvider();
        try {
            const result = await signInWithPopup(auth, provider);
            await saveAndRedirect({
                uid: result.user.uid,
                name: result.user.displayName,
                email: result.user.email,
                method: "Google"
            }, issue);
            message.success(`Xush kelibsiz!`);
        } catch (error) {
            message.error("Google auth xatosi.");
        } finally {
            setLoading(false);
        }
    };

    const onHandleSubmit = async (e) => {
        e.preventDefault();
        if (!issue) return message.warning("Muammo turini tanlang!");

        setLoading(true);
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());

        // Parol uzunligini tekshirish (Firebase kamida 6 ta belgi so'raydi)
        if (data.password.length < 6) {
            setLoading(false);
            return message.error("Parol kamida 6 ta belgidan iborat bo'lishi kerak!");
        }

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
            await saveAndRedirect({
                uid: userCredential.user.uid,
                name: data.name,
                email: data.email,
                phone: data.phone,
                method: "Email/Password"
            }, issue);
            message.success("Ro'yxatdan o'tdingiz!");
        } catch (error) {
            // 400 xatoligining asosiy sababi shu yerda aniqlanadi
            console.error(error.code);
            if (error.code === 'auth/email-already-in-use') {
                message.error("Bu email allaqachon ro'yxatdan o'tgan!");
            } else {
                message.error("Xatolik: " + error.message);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', background: '#f4f7fe', py: 5 }}>
            <Container maxWidth="sm">
                <Card style={{ borderRadius: '24px', padding: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, textAlign: 'center', color: '#1a202c' }}>
                        Ro'yxatdan o'tish
                    </Typography>
                    
                    <Box sx={{ mt: 3, mb: 3 }}>
                        <Typography variant="body2" sx={{ mb: 1, color: '#4A90E2', fontWeight: 600 }}>
                            1-qadam: Muammo turini tanlang *
                        </Typography>
                        <Select 
                            size="large"
                            placeholder="Sizni nima bezovta qilmoqda?"
                            style={{ width: '100%' }}
                            value={issue}
                            onChange={(val) => setIssue(val)}
                            options={[
                                { value: 'Stress', label: 'Stress va xavotir' },
                                { value: 'Depressiya', label: 'Depressiya' },
                                { value: 'Munosabatlar', label: 'Oilaviy munosabatlar' }
                            ]}
                        />
                    </Box>

                    <Button 
                        block 
                        icon={<GoogleIcon />} 
                        size="large" 
                        loading={loading}
                        disabled={!issue}
                        onClick={handleGoogleAuth}
                        style={{ borderRadius: '12px', height: '50px', marginBottom: '20px' }}
                    >
                        Google bilan davom etish
                    </Button>

                    <Divider plain>yoki email bilan</Divider>

                    <form onSubmit={onHandleSubmit}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
                            <TextField fullWidth name="name" label="Ismingiz" required variant="outlined" />
                            <TextField fullWidth name="phone" label="Telefon" required variant="outlined" />
                            <TextField fullWidth name="email" label="Email" type="email" required variant="outlined" />
                            <TextField fullWidth name="password" label="Parol (min. 6 belgi)" type="password" required variant="outlined" />
                            
                            <Button 
                                type="primary" 
                                size="large" 
                                htmlType="submit" 
                                loading={loading}
                                disabled={!issue}
                                style={{ height: '54px', fontSize: '17px', fontWeight: 600, borderRadius: '12px' }}
                            >
                                Ro'yxatdan o'tish
                            </Button>
                        </Box>
                    </form>

                    <Box sx={{ mt: 3, textAlign: 'center' }}>
                        <Typography variant="body2" color="textSecondary">
                            Akkauntingiz bormi? <Link to="/login" style={{ color: '#4A90E2', fontWeight: 600, textDecoration: 'none' }}>Kirish</Link>
                        </Typography>
                    </Box>
                </Card>
            </Container>
        </Box>
    );
};

export default Register;