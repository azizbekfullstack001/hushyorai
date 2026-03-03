import React, { useState, useEffect } from 'react';
import { 
    Layout, Menu, Card, Row, Col, Typography, Avatar, 
    Statistic, Badge, Button, Tag, Divider, Spin, Switch, App,
    Space, Progress, Tabs, Empty, Skeleton, List
} from 'antd';
import { 
    MessageOutlined, UserOutlined, CalendarOutlined, 
    StarOutlined, LogoutOutlined, DashboardOutlined, 
    SettingOutlined, BellOutlined, MailOutlined, PhoneOutlined,
    PlusOutlined, RiseOutlined, EditOutlined, GlobalOutlined,
    ArrowRightOutlined, InfoCircleOutlined, AuditOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase';
import { 
    doc, getDoc, collection, query, where, 
    onSnapshot, orderBy, updateDoc 
} from 'firebase/firestore';

const { Header, Content, Sider } = Layout;
const { Title, Text, Paragraph } = Typography;

const MentorProfile = () => {
    const navigate = useNavigate();
    const { message } = App.useApp();
    const [mentorData, setMentorData] = useState(null);
    const [recentChats, setRecentChats] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [isOnline, setIsOnline] = useState(true);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribeAuth = auth.onAuthStateChanged(async (user) => {
            if (user) {
                try {
                    const docSnap = await getDoc(doc(db, "users", user.uid));
                    if (docSnap.exists() && docSnap.data().role === 'mentor') {
                        const data = docSnap.data();
                        setMentorData({ id: user.uid, ...data });
                        setIsOnline(data.online ?? true);
                    } else {
                        message.error("Kirish ruxsati yo'q!");
                        navigate('/profile');
                    }
                } catch (error) {
                    console.error("Xato:", error);
                } finally {
                    setLoading(false);
                }
            } else {
                navigate('/login');
            }
        });

        return () => unsubscribeAuth();
    }, [navigate, message]);

    useEffect(() => {
        if (!auth.currentUser) return;

        const q = query(
            collection(db, "chats"),
            where("receiverId", "==", auth.currentUser.uid),
            orderBy("createdAt", "desc")
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const allMsgs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            const uniqueChats = [];
            const seenUsers = new Set();

            allMsgs.forEach(msg => {
                if (!seenUsers.has(msg.senderId)) {
                    seenUsers.add(msg.senderId);
                    uniqueChats.push(msg);
                }
            });

            setRecentChats(uniqueChats);
            setUnreadCount(allMsgs.filter(c => !c.isRead).length);
        });

        return () => unsubscribe();
    }, []);

    const handleStatusChange = async (checked) => {
        setIsOnline(checked);
        try {
            const mentorRef = doc(db, "users", auth.currentUser.uid);
            await updateDoc(mentorRef, { online: checked });
            message.success(checked ? "Status: Onlayn" : "Status: Oflayn");
        } catch (e) {
            message.error("Statusni yangilab bo'lmadi");
        }
    };

    const handleLogout = async () => {
        try {
            const mentorRef = doc(db, "users", auth.currentUser.uid);
            await updateDoc(mentorRef, { online: false });
            await auth.signOut();
            navigate('/login');
        } catch (error) {
            message.error("Chiqishda xato!");
        }
    };

    const tabItems = [
        {
            key: '1',
            label: (<span><MessageOutlined /> Suhbatlar</span>),
            children: (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '10px 0' }}>
                    {recentChats.length > 0 ? recentChats.map(chat => (
                        <Card 
                            key={chat.id} 
                            hoverable 
                            size="small"
                            styles={{ body: { padding: '12px' } }}
                            style={{ 
                                borderLeft: chat.isRead ? '1px solid #f0f0f0' : '4px solid #722ed1',
                                background: chat.isRead ? '#fff' : '#f9f0ff',
                                borderRadius: '12px'
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <Space size="middle">
                                    <Avatar 
                                        size={45} 
                                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${chat.senderId}`} 
                                    />
                                    <div>
                                        <Text strong>{chat.senderName}</Text><br />
                                        <Text type="secondary" ellipsis style={{ maxWidth: 200 }}>{chat.text}</Text>
                                    </div>
                                </Space>
                                <Button type="primary" ghost shape="round" onClick={() => navigate('/chat', { state: { receiverId: chat.senderId } })}>Javob</Button>
                            </div>
                        </Card>
                    )) : <Empty description="Xabarlar yo'q" />}
                </div>
            )
        },
        // --- YANGI QO'SHILGAN SHAXSIY MA'LUMOTLAR TABI ---
        {
            key: '2',
            label: (<span><InfoCircleOutlined /> Shaxsiy ma'lumotlar</span>),
            children: (
                <div style={{ padding: '15px 5px' }}>
                    <Row gutter={[24, 24]}>
                        <Col span={24}>
                            <Title level={5}><AuditOutlined /> Biografiya</Title>
                            <Paragraph style={{ fontSize: '15px', color: '#555' }}>
                                {mentorData?.bio || "Mentor haqida ma'lumot kiritilmagan. Profilni tahrirlash orqali o'zingiz haqingizda yozing."}
                            </Paragraph>
                        </Col>
                        
                        <Col xs={24} md={12}>
                            <Title level={5}><SettingOutlined /> Kontaktlar</Title>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                <div><MailOutlined style={{ color: '#1890ff' }} /> <Text strong> Email:</Text> <br/><Text>{mentorData?.email || 'Noma\'lum'}</Text></div>
                                <div><PhoneOutlined style={{ color: '#52c41a' }} /> <Text strong> Telefon:</Text> <br/><Text>{mentorData?.phone || 'Kiritilmagan'}</Text></div>
                                <div><GlobalOutlined style={{ color: '#722ed1' }} /> <Text strong> Manzil:</Text> <br/><Text>{mentorData?.address || 'Masofaviy'}</Text></div>
                            </div>
                        </Col>

                        <Col xs={24} md={12}>
                            <Title level={5}><StarOutlined /> Malaka va Sertifikatlar</Title>
                            <List
                                size="small"
                                dataSource={mentorData?.certificates || ["Psixologiya bo'yicha bakalavr", "Professional Coach sertifikati"]}
                                renderItem={item => <List.Item><Tag color="purple">{item}</Tag></List.Item>}
                            />
                        </Col>
                    </Row>
                </div>
            )
        }
    ];

    if (loading) return (
        <div style={{ padding: '50px', background: '#f4f7fe', height: '100vh' }}>
            <Skeleton active avatar paragraph={{ rows: 10 }} />
        </div>
    );

    return (
        <Layout style={{ minHeight: '100vh', background: '#f0f2f5' }}>
            <Sider theme="light" width={260} breakpoint="lg" collapsedWidth="0" 
                style={{ boxShadow: '2px 0 10px rgba(0,0,0,0.05)', position: 'fixed', height: '100vh', left: 0, zIndex: 100 }}
            >
                <div style={{ padding: '30px 20px', textAlign: 'center' }}>
                    <Badge dot status={isOnline ? "success" : "default"} offset={[-10, 80]}>
                        <Avatar size={90} src={mentorData.photoURL} style={{ border: '3px solid #722ed1', padding: 2 }} />
                    </Badge>
                    <Title level={4} style={{ marginTop: 15, marginBottom: 0 }}>{mentorData.displayName}</Title>
                    <Tag color="purple" style={{ marginTop: 8 }}>{mentorData.specialization || "Ekspert Mentor"}</Tag>
                    
                    <div style={{ marginTop: 25, background: '#f9f0ff', padding: '10px', borderRadius: '12px' }}>
                        <Text size="small" type="secondary">Ish holati</Text><br />
                        <Switch checked={isOnline} onChange={handleStatusChange} size="small" style={{ marginTop: 5 }} />
                    </div>
                </div>
                
                <Menu 
                    mode="inline" 
                    defaultSelectedKeys={['1']} 
                    style={{ borderRight: 0 }}
                    items={[
                        { key: '1', icon: <DashboardOutlined />, label: 'Dashboard' },
                        { key: '2', icon: <MessageOutlined />, label: 'Xabarlar' },
                        { key: '3', icon: <CalendarOutlined />, label: 'Kalendar' },
                        { key: 'logout', icon: <LogoutOutlined />, label: 'Chiqish', danger: true },
                    ]} 
                    onClick={({key}) => key === 'logout' ? handleLogout() : null}
                />
            </Sider>

            <Layout style={{ marginLeft: 260 }}>
                <Header style={{ background: '#fff', padding: '0 30px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 99 }}>
                    <Title level={5} style={{ margin: 0 }}>Mentor Paneli</Title>
                    <Space size="large">
                        <Badge count={unreadCount}><Button type="text" icon={<BellOutlined style={{ fontSize: 20 }} />} /></Badge>
                        <Avatar src={mentorData.photoURL} />
                    </Space>
                </Header>

                <Content style={{ padding: '25px' }}>
                    <Row gutter={[20, 20]}>
                        <Col xs={24} md={8}>
                            <Card variant="borderless" style={{ borderRadius: 16, background: 'linear-gradient(135deg, #722ed1 0%, #b37feb 100%)' }}>
                                <Statistic title={<Text style={{ color: '#fff' }}>Jami mijozlar</Text>} value={mentorData.clientsCount || 120} valueStyle={{ color: '#fff' }} prefix={<UserOutlined style={{ color: '#fff' }} />} />
                            </Card>
                        </Col>
                        <Col xs={24} md={8}>
                            <Card variant="borderless" style={{ borderRadius: 16 }}>
                                <Statistic title="Reyting" value={mentorData.rating || 4.9} suffix="/ 5" prefix={<StarOutlined style={{ color: '#fadb14' }} />} />
                            </Card>
                        </Col>
                    </Row>

                    <Row gutter={[20, 20]} style={{ marginTop: 25 }}>
                        <Col xs={24} lg={16}>
                            <Card style={{ borderRadius: 16, minHeight: '400px' }}>
                                <Tabs defaultActiveKey="1" items={tabItems} />
                            </Card>
                        </Col>

                        <Col xs={24} lg={8}>
                            <Card 
                                title="Mentor Tajribasi" 
                                extra={<Button type="link" icon={<EditOutlined />}>Edit</Button>} 
                                style={{ borderRadius: 16 }}
                            >
                                <Space direction="vertical" style={{ width: '100%' }} size="large">
                                    <div>
                                        <Text type="secondary">Soha:</Text>
                                        <div style={{ fontWeight: 600 }}>{mentorData.specialization || "Psixologiya"}</div>
                                    </div>
                                    <div>
                                        <Text type="secondary">Ish staji:</Text>
                                        <div style={{ fontWeight: 600 }}>{mentorData.experience || "Yozilmagan"}</div>
                                    </div>
                                    <div>
                                        <Text type="secondary">Profil to'liqligi:</Text>
                                        <Progress percent={mentorData.bio ? 100 : 60} size="small" status="active" />
                                    </div>
                                </Space>
                            </Card>
                        </Col>
                    </Row>
                </Content>
            </Layout>
        </Layout>
    );
};

export default MentorProfile;