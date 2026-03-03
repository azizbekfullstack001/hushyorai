import React, { useState, useEffect, useRef } from 'react';
import { 
    Layout, Menu, Card, Row, Col, Typography, Button, 
    Avatar, Form, Input, Divider, message, Space, 
    Badge, Tag, Spin, Statistic, Modal, Progress, List, Tooltip, Popover, Upload, Skeleton
} from 'antd';
import { 
    UserOutlined, LogoutOutlined, CrownFilled, 
    VideoCameraOutlined, RobotOutlined, TeamOutlined, 
    CheckSquareOutlined, ThunderboltOutlined, SendOutlined,
    HistoryOutlined, LockOutlined, EditOutlined, SaveOutlined, MailOutlined, CameraOutlined, MenuUnfoldOutlined, MenuFoldOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase'; 
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { 
    doc, getDoc, updateDoc, collection, query, 
    where, getDocs, onSnapshot, serverTimestamp 
} from 'firebase/firestore'; 
import Groq from "groq-sdk";

const { Header, Content, Sider } = Layout;
const { Title, Text } = Typography;

const groq = new Groq({
    apiKey: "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",
    dangerouslyAllowBrowser: true 
});

const Profile = () => {
    const navigate = useNavigate();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [aiLoading, setAiLoading] = useState(false);
    const [userData, setUserData] = useState(null);
    const [activeMenu, setActiveMenu] = useState('1');
    const [isMentorModalOpen, setIsMentorModalOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);
    
    const [realMentors, setRealMentors] = useState([]);
    const [mentorsLoading, setMentorsLoading] = useState(false);
    
    const [unreadCount, setUnreadCount] = useState(0);
    const [unreadMentors, setUnreadMentors] = useState([]); 
    const [newMsgMentorsData, setNewMsgMentorsData] = useState([]);

    const scrollRef = useRef(null);
    const [inputText, setInputText] = useState('');
    const [chatMessages, setChatMessages] = useState([
        { role: 'ai', text: 'Salom! Men SoulCare AI psixologiman. Bugun o\'zingizni qanday his qilyapsiz?', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }
    ]);

    // Profilni yangilash
    const handleUpdateProfile = async (values) => {
        setLoading(true);
        try {
            const userRef = doc(db, "users", userData.uid);
            await updateDoc(userRef, {
                displayName: values.displayName,
                bio: values.bio || "",
                photoURL: values.photoURL || userData.photoURL || "",
                updatedAt: serverTimestamp()
            });
            setUserData(prev => ({ ...prev, ...values }));
            message.success("Profil muvaffaqiyatli yangilandi!");
        } catch (error) {
            console.error(error);
            message.error("Xatolik yuz berdi");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
        }
    }, [chatMessages, aiLoading]);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser) {
                const docRef = doc(db, "users", currentUser.uid);
                const docSnap = await getDoc(docRef);
                
                await updateDoc(docRef, { isOnline: true, lastSeen: serverTimestamp() });

                if (docSnap.exists()) {
                    const data = docSnap.data();
                    setUserData({ uid: currentUser.uid, ...data });
                    form.setFieldsValue(data);
                } else {
                    setUserData({ uid: currentUser.uid, plan: 'free', displayName: currentUser.displayName });
                }
            } else {
                navigate('/login');
            }
        });
        return () => unsubscribe();
    }, [navigate, form]);

    useEffect(() => {
        if (!userData?.uid) return;
        const q = query(
            collection(db, "chats"), 
            where("receiverId", "==", userData.uid),
            where("isRead", "==", false)
        );
        const unsubscribe = onSnapshot(q, async (snapshot) => {
            setUnreadCount(snapshot.size);
            const senderIds = [...new Set(snapshot.docs.map(doc => doc.data().senderId))];
            setUnreadMentors(senderIds);

            const mentorDetails = [];
            for (const id of senderIds) {
                const mentorDoc = await getDoc(doc(db, "users", id));
                if (mentorDoc.exists()) {
                    mentorDetails.push({ id: mentorDoc.id, ...mentorDoc.data() });
                }
            }
            setNewMsgMentorsData(mentorDetails);
        });
        return () => unsubscribe();
    }, [userData?.uid]);

    const fetchRealMentors = async () => {
        setMentorsLoading(true);
        try {
            const q = query(collection(db, "users"), where("role", "==", "mentor"));
            const querySnapshot = await getDocs(q);
            const mentors = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setRealMentors(mentors);
        } catch (error) {
            message.error("Mentorlar yuklanmadi");
        } finally {
            setMentorsLoading(false);
        }
    };

    const handleSendMessage = async () => {
        if (!inputText.trim() || aiLoading) return;
        const timestamp = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        const userMsg = { role: 'user', text: inputText, time: timestamp };
        setChatMessages(prev => [...prev, userMsg]);
        setInputText('');
        setAiLoading(true);
        try {
            const response = await groq.chat.completions.create({
                messages: [
                    { role: "system", content: "Siz professional psixologsiz. Empatiya bilan javob bering." },
                    ...chatMessages.map(m => ({ role: m.role === 'ai' ? 'assistant' : 'user', content: m.text })),
                    { role: "user", content: inputText }
                ],
                model: "llama-3.3-70b-versatile",
            });
            const aiText = response.choices[0]?.message?.content || "...";
            setChatMessages(prev => [...prev, { role: 'ai', text: aiText, time: timestamp }]);
        } catch (e) {
            message.error("Aloqa uzildi");
        } finally {
            setAiLoading(false);
        }
    };

    const isPro = userData?.plan === 'pro';

    const notificationContent = (
        <List
            itemLayout="horizontal"
            dataSource={newMsgMentorsData}
            locale={{ emptyText: 'Yangi xabarlar yo\'q' }}
            renderItem={mentor => (
                <List.Item 
                    style={{ cursor: 'pointer' }} 
                    onClick={() => { setIsMentorModalOpen(true); fetchRealMentors(); }}
                >
                    <List.Item.Meta
                        avatar={<Avatar src={mentor.photoURL} />}
                        title={mentor.displayName}
                        description={<Text type="success" size="small">Sizga yangi xabar yubordi</Text>}
                    />
                </List.Item>
            )}
        />
    );

    return (
        <Layout style={{ minHeight: '100vh', background: '#f0f2f5' }}>
            <Sider 
                theme="light" 
                collapsible 
                collapsed={collapsed} 
                onCollapse={(value) => setCollapsed(value)}
                width={260} 
                style={{ position: 'fixed', height: '100vh', zIndex: 100, left: 0 }}
            >
                <div style={{ padding: '20px 24px', textAlign: 'center' }}>
                    {!collapsed && <Title level={3} style={{ color: '#1890ff', margin: 0 }}>Hushyor AI</Title>}
                    <Tag color={isPro ? "gold" : "default"} icon={isPro ? <CrownFilled /> : null} style={{ marginTop: 8 }}>
                        {isPro ? "Premium" : "Free"}
                    </Tag>
                </div>

                <Menu 
                    mode="inline" 
                    selectedKeys={[activeMenu]} 
                    items={[
                        { key: '1', icon: <UserOutlined />, label: 'Profil' },
                        { key: '3', icon: <CheckSquareOutlined />, label: 'Testlar' },
                        { key: '4', icon: <RobotOutlined />, label: 'AI Psixolog', disabled: !isPro },
                        { key: 'mentor', icon: <Badge count={unreadCount} size="small"><TeamOutlined /></Badge>, label: 'Mentorlar', disabled: !isPro },
                        { type: 'divider' },
                        { key: 'logout', icon: <LogoutOutlined />, label: 'Chiqish', danger: true }
                    ]}
                    onClick={({ key }) => {
                        if (key === 'logout') signOut(auth);
                        else if (key === 'mentor') { fetchRealMentors(); setIsMentorModalOpen(true); }
                        else setActiveMenu(key);
                    }}
                />
            </Sider>

            <Layout style={{ marginLeft: collapsed ? 80 : 260, transition: 'all 0.2s' }}>
                <Header style={{ background: '#fff', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 2px 8px #f0f1f2' }}>
                    {React.createElement(collapsed ? MenuUnfoldOutlined : MenuFoldOutlined, {
                        className: 'trigger',
                        onClick: () => setCollapsed(!collapsed),
                        style: { fontSize: '18px', cursor: 'pointer' }
                    })}
                    <Space size="middle">
                        <Popover 
                            content={notificationContent} 
                            title="Bildirishnomalar" 
                            trigger="click" 
                            placement="bottomRight"
                        >
                            <Badge count={unreadCount} dot={unreadCount > 0}>
                                <Button type="text" icon={<MailOutlined style={{ fontSize: '18px' }} />} />
                            </Badge>
                        </Popover>
                        <Divider type="vertical" />
                        <Text strong style={{ display: collapsed ? 'none' : 'inline' }}>{userData?.displayName}</Text>
                        <Avatar src={userData?.photoURL} icon={<UserOutlined />} style={{ border: '1px solid #1890ff' }} />
                    </Space>
                </Header>

                <Content style={{ padding: '24px', minHeight: 280 }}>
                    {activeMenu === '1' && (
                        <Row gutter={[24, 24]}>
                            <Col span={24} lg={8}>
                                <Card 
                                    hoverable
                                    style={{ borderRadius: 20, textAlign: 'center', overflow: 'hidden' }}
                                    cover={<div style={{ height: 100, background: 'linear-gradient(45deg, #1890ff, #722ed1)' }} />}
                                >
                                    <div style={{ position: 'relative', display: 'inline-block' }}>
                                        <Avatar 
                                            size={100} 
                                            src={userData?.photoURL} 
                                            style={{ marginTop: -50, border: '4px solid white', backgroundColor: '#f0f2f5' }}
                                            icon={<UserOutlined />}
                                        />
                                        <Upload showUploadList={false}>
                                            <Button 
                                                shape="circle" 
                                                icon={<CameraOutlined />} 
                                                size="small" 
                                                style={{ position: 'absolute', bottom: 0, right: 0 }} 
                                            />
                                        </Upload>
                                    </div>
                                    <Title level={4} style={{ marginTop: 10, marginBottom: 0 }}>{userData?.displayName}</Title>
                                    <Text type="secondary">{userData?.email || "Email kiritilmagan"}</Text>
                                    
                                    <Divider />
                                    <Row>
                                        <Col span={12}>
                                            <Statistic title="Sessiyalar" value={12} valueStyle={{ fontSize: 18, color: '#1890ff' }} />
                                        </Col>
                                        <Col span={12}>
                                            <Statistic title="Plan" value={isPro ? "Pro" : "Free"} valueStyle={{ fontSize: 18, color: isPro ? '#faad14' : '#8c8c8c' }} />
                                        </Col>
                                    </Row>
                                    <div style={{ marginTop: 20 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                                            <Text size="small">Ruhiy holat</Text>
                                            <Text strong>80%</Text>
                                        </div>
                                        <Progress percent={80} size="small" status="active" strokeColor={{ '0%': '#108ee9', '100%': '#87d068' }} />
                                    </div>
                                </Card>
                            </Col>

                            <Col span={24} lg={16}>
                                <Card 
                                    title={<span><EditOutlined /> Profilni tahrirlash</span>} 
                                    style={{ borderRadius: 20, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                                >
                                    {userData ? (
                                        <Form 
                                            form={form} 
                                            layout="vertical" 
                                            onFinish={handleUpdateProfile}
                                            requiredMark={false}
                                        >
                                            <Row gutter={16}>
                                                <Col span={24} md={12}>
                                                    <Form.Item label="To'liq ism" name="displayName" rules={[{ required: true, message: 'Ismingizni kiriting' }]}>
                                                        <Input prefix={<UserOutlined />} size="large" />
                                                    </Form.Item>
                                                </Col>
                                                <Col span={24} md={12}>
                                                    <Form.Item label="Email manzili" name="email">
                                                        <Input prefix={<MailOutlined />} size="large" disabled />
                                                    </Form.Item>
                                                </Col>
                                                <Col span={24}>
                                                    <Form.Item label="Bio (O'zingiz haqingizda qisqacha)" name="bio">
                                                        <Input.TextArea rows={4} placeholder="O'z xarakteringiz yoki maqsadlaringiz haqida yozing..." style={{ borderRadius: 8 }} />
                                                    </Form.Item>
                                                </Col>
                                            </Row>
                                            <Button 
                                                type="primary" 
                                                htmlType="submit" 
                                                icon={<SaveOutlined />} 
                                                loading={loading}
                                                size="large"
                                                block
                                                style={{ borderRadius: 8, height: 45, background: 'linear-gradient(45deg, #1890ff, #40a9ff)' }}
                                            >
                                                O'zgarishlarni saqlash
                                            </Button>
                                        </Form>
                                    ) : <Skeleton active />}
                                </Card>
                            </Col>
                        </Row>
                    )}

                    {activeMenu === '4' && isPro && (
                        <Card style={{ borderRadius: 16, height: 'calc(100vh - 160px)', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                            <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', padding: '10px' }}>
                                {chatMessages.map((m, i) => (
                                    <div key={i} style={{ textAlign: m.role === 'user' ? 'right' : 'left', marginBottom: 20 }}>
                                        <Space align="start" direction={m.role === 'user' ? 'horizontal-reverse' : 'horizontal'}>
                                            <Avatar icon={m.role === 'user' ? <UserOutlined /> : <RobotOutlined />} 
                                                    style={{ backgroundColor: m.role === 'user' ? '#1890ff' : '#87d068' }} />
                                            <div style={{ 
                                                maxWidth: '500px', 
                                                padding: '12px 16px', 
                                                borderRadius: 16, 
                                                background: m.role === 'user' ? '#1890ff' : '#f0f2f5',
                                                color: m.role === 'user' ? '#fff' : '#000',
                                                boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
                                                textAlign: 'left'
                                            }}>
                                                {m.text}
                                                <div style={{ fontSize: '10px', opacity: 0.6, marginTop: 5, textAlign: 'right' }}>{m.time}</div>
                                            </div>
                                        </Space>
                                    </div>
                                ))}
                                {aiLoading && (
                                    <div style={{ marginLeft: 50 }}>
                                        <Spin tip="SoulCare AI o'ylamoqda..." size="small" />
                                    </div>
                                )}
                            </div>
                            <div style={{ paddingTop: 20, borderTop: '1px solid #f0f0f0' }}>
                                <Input.Search
                                    placeholder="Qanday muammo sizni qiynamoqda?"
                                    enterButton={<SendOutlined />}
                                    size="large"
                                    value={inputText}
                                    onChange={e => setInputText(e.target.value)}
                                    onSearch={handleSendMessage}
                                    loading={aiLoading}
                                />
                            </div>
                        </Card>
                    )}
                </Content>
            </Layout>

            <Modal
                title={<Title level={4}>Professional Mentorlar</Title>}
                open={isMentorModalOpen}
                onCancel={() => setIsMentorModalOpen(false)}
                footer={null}
                width={700}
                centered
            >
                <List
                    loading={mentorsLoading}
                    dataSource={realMentors}
                    renderItem={mentor => (
                        <List.Item 
                            style={{ padding: '16px 0' }}
                            actions={[
                                <Button type="primary" ghost onClick={() => navigate('/mentor', { state: { mentor } })}>
                                    Bog'lanish
                                </Button>
                            ]}
                        >
                            <List.Item.Meta
                                avatar={
                                    <Badge dot status={mentor.isOnline ? "success" : "default"} offset={[-2, 32]}>
                                        <Avatar size={48} src={mentor.photoURL} icon={<UserOutlined />} />
                                    </Badge>
                                }
                                title={
                                    <Space>
                                        <Text strong style={{ fontSize: 16 }}>{mentor.displayName}</Text>
                                        {unreadMentors.includes(mentor.id) && <Badge status="processing" color="green" text="Yangi" />}
                                    </Space>
                                }
                                description={
                                    <>
                                        <Tag color="blue">{mentor.specialization || 'Psixolog'}</Tag>
                                        <div style={{ marginTop: 4, fontSize: 12, color: '#8c8c8c' }}>{mentor.email}</div>
                                    </>
                                }
                            />
                        </List.Item>
                    )}
                />
            </Modal>
        </Layout>
    );
};

export default Profile;