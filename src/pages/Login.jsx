import React, { useState } from 'react';
import { Card, Input, Button, Typography, Form, Divider, message } from 'antd';
import { MailOutlined, LockOutlined, GoogleOutlined } from '@ant-design/icons';
import { useNavigate, Link } from 'react-router-dom';
import { auth, db } from '../firebase'; // db (Firestore) qo'shildi
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore'; // Firestore funksiyalari

const { Title, Text } = Typography;

const Login = () => {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Rolni tekshirish va yo'naltirish funksiyasi
    const checkUserRoleAndNavigate = async (user) => {
        try {
            const userDoc = await getDoc(doc(db, "users", user.uid));
            
            if (userDoc.exists()) {
                const userData = userDoc.data();
                const role = userData.role;

                // Rolga qarab yo'naltirish
                if (role === 'admin') {
                    navigate('/admin');
                } else if (role === 'mentor') {
                    navigate('/profilementor');
                } else {
                    navigate('/profile');
                }
            } else {
                // Agar user bazada bo'lmasa (masalan, birinchi marta Google orqali kirsa)
                navigate('/profile');
            }
        } catch (error) {
            console.error("Rolni aniqlashda xatolik:", error);
            navigate('/profile'); // Xatolik bo'lsa standart profilga
        }
    };

    const handleGoogle = async () => {
        const provider = new GoogleAuthProvider();
        try {
            const result = await signInWithPopup(auth, provider);
            message.success("Xush kelibsiz!");
            await checkUserRoleAndNavigate(result.user);
        } catch (error) {
            message.error("Google orqali kirishda xatolik");
        }
    };

    const onFinish = async (values) => {
        setLoading(true);
        try {
            const result = await signInWithEmailAndPassword(auth, values.email, values.password);
            message.success("Kirish muvaffaqiyatli!");
            
            // Rolni tekshirishni chaqiramiz
            await checkUserRoleAndNavigate(result.user);
            
        } catch (error) {
            message.error("Email yoki parol xato!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f4f7fe', padding: '20px' }}>
            <Card style={{ width: 380, borderRadius: 20, boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}>
                <div style={{ textAlign: 'center', marginBottom: 25 }}>
                    <Title level={2} style={{ marginBottom: 0 }}>Xush kelibsiz</Title>
                    <Text type="secondary">Tizimga kirish uchun ma'lumotlarni yozing</Text>
                </div>

                <Button block icon={<GoogleOutlined />} onClick={handleGoogle} size="large" style={{ borderRadius: 8, marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    Google orqali kirish
                </Button>

                <Divider plain><Text type="secondary">yoki</Text></Divider>

                <Form layout="vertical" onFinish={onFinish}>
                    <Form.Item name="email" rules={[{ required: true, message: 'Emailni kiriting!', type: 'email' }]}>
                        <Input prefix={<MailOutlined />} placeholder="Email" size="large" style={{ borderRadius: 8 }} />
                    </Form.Item>
                    <Form.Item name="password" rules={[{ required: true, message: 'Parolni kiriting!' }]}>
                        <Input.Password prefix={<LockOutlined />} placeholder="Parol" size="large" style={{ borderRadius: 8 }} />
                    </Form.Item>
                    <Button type="primary" htmlType="submit" block size="large" loading={loading} style={{ borderRadius: 8, height: 45 }}>
                        Kirish
                    </Button>
                </Form>

                <div style={{ textAlign: 'center', marginTop: 20 }}>
                    <Text>Hali akkauntingiz yo'qmi? <Link to="/register">Ro'yxatdan o'tish</Link></Text>
                </div>
            </Card>
        </div>
    );
};

export default Login;