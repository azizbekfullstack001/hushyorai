import React, { useState } from 'react';
import { Card, Input, Button, Typography, Row, Col, message, Space } from 'antd';
import { CreditCardOutlined, LockOutlined, CalendarOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

// FIREBASE IMPORTLARI
import { auth, db } from '../firebase';
import { doc, updateDoc } from 'firebase/firestore';

const { Title, Text } = Typography;

const Payment = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handlePay = async () => {
        const user = auth.currentUser;

        if (!user) {
            message.error("Tizimga kirmagansiz!");
            return navigate('/login');
        }

        setLoading(true);
        try {
            // 1. To'lov simulatsiyasi (haqiqiy tizimda bu yerda API chaqiriladi)
            await new Promise(resolve => setTimeout(resolve, 2000));

            // 2. FIRESTOREDA PLANNI YANGILASH
            const userRef = doc(db, "users", user.uid);
            await updateDoc(userRef, {
                plan: "pro" // Endi foydalanuvchi Premium
            });

            message.success("To'lov muvaffaqiyatli! Premium imkoniyatlar faollashdi.");
            
            // 3. Profilga yo'naltirish
            navigate('/profile');
        } catch (error) {
            console.error(error);
            message.error("To'lovni saqlashda xatolik yuz berdi.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '60px 20px', background: '#f0f2f5', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                transition={{ duration: 0.5 }}
                style={{ maxWidth: 450, width: '100%' }}
            >
                <Card 
                    title={<Title level={3} style={{ margin: 0, textAlign: 'center' }}>Premiumga o'tish</Title>} 
                    bordered={false} 
                    style={{ borderRadius: 24, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                >
                    <Space direction="vertical" style={{ width: '100%' }} size="large">
                        <div style={{ textAlign: 'center', marginBottom: 10 }}>
                            <Text type="secondary">Barcha imkoniyatlarni cheksiz ochish uchun to'lovni amalga oshiring.</Text>
                        </div>

                        <div>
                            <Text strong>Karta raqami</Text>
                            <Input size="large" prefix={<CreditCardOutlined />} placeholder="0000 0000 0000 0000" maxLength={16} />
                        </div>

                        <Row gutter={16}>
                            <Col span={12}>
                                <Text strong>Muddati</Text>
                                <Input size="large" prefix={<CalendarOutlined />} placeholder="MM/YY" maxLength={5} />
                            </Col>
                            <Col span={12}>
                                <Text strong>CVV</Text>
                                <Input.Password size="large" prefix={<LockOutlined />} placeholder="***" maxLength={3} />
                            </Col>
                        </Row>

                        <div style={{ background: '#e6f7ff', padding: '20px', borderRadius: 16, textAlign: 'center', border: '1px solid #91d5ff' }}>
                            <Text style={{ color: '#0050b3' }}>To'lov miqdori:</Text>
                            <Title level={2} style={{ margin: 0, color: '#0050b3' }}>50,000 so'm</Title>
                            <Text size="small" type="secondary">Bir martalik to'lov</Text>
                        </div>

                        <Button 
                            type="primary" 
                            block 
                            size="large" 
                            loading={loading} 
                            onClick={handlePay} 
                            style={{ 
                                height: 55, 
                                borderRadius: 14, 
                                fontWeight: 'bold', 
                                fontSize: 18,
                                background: 'linear-gradient(90deg, #1890ff 0%, #096dd9 100%)',
                                border: 'none'
                            }}
                        >
                            Tasdiqlash va Faollashtirish
                        </Button>
                        
                        <Button type="link" block onClick={() => navigate('/profile')}>
                            Bekor qilish
                        </Button>
                    </Space>
                </Card>
            </motion.div>
        </div>
    );
};

export default Payment;