import React, { useState, useEffect, useRef } from 'react';
import { 
    Layout, Typography, Input, Button, Avatar, Space, 
    Card, Badge, message, Spin, Tooltip, Upload, Popover
} from 'antd';
import { 
    SendOutlined, ArrowLeftOutlined, CheckOutlined, 
    DoubleRightOutlined, PaperClipOutlined, SmileOutlined,
    VerticalAlignBottomOutlined, MoreOutlined
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { db, auth } from '../firebase';
import { 
    collection, addDoc, query, orderBy, 
    onSnapshot, serverTimestamp, where, doc, writeBatch 
} from 'firebase/firestore';

const { Header, Content } = Layout;
const { Title, Text } = Typography;

const MentorPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const scrollRef = useRef(null);
    const [loading, setLoading] = useState(true);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [showScrollBtn, setShowScrollBtn] = useState(false);

    const selectedMentor = location.state?.mentor;

    const getConsistentChatId = (uid1, uid2) => {
        return [uid1, uid2].sort().join('_');
    };

    useEffect(() => {
        if (!selectedMentor) {
            message.warning("Mentor ma'lumotlari topilmadi!");
            navigate(-1);
        }
    }, [selectedMentor, navigate]);

    useEffect(() => {
        if (!auth.currentUser || !selectedMentor?.id) return;

        const chatId = getConsistentChatId(auth.currentUser.uid, selectedMentor.id);
        
        const q = query(
            collection(db, "chats"),
            where("chatId", "==", chatId),
            orderBy("createdAt", "asc")
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const fetchedMessages = snapshot.docs.map(doc => ({ 
                id: doc.id, 
                ...doc.data() 
            }));
            
            setMessages(fetchedMessages);
            setLoading(false);
            
            if (fetchedMessages.length > 0) {
                markMessagesAsRead(fetchedMessages);
            }
        }, (error) => {
            console.error("Xabarlarni olishda xato:", error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [selectedMentor?.id]);

    const markMessagesAsRead = async (msgList) => {
        if (!auth.currentUser) return;
        const unread = msgList.filter(m => m.receiverId === auth.currentUser.uid && !m.isRead);
        
        if (unread.length === 0) return;

        const batch = writeBatch(db);
        unread.forEach(m => {
            const ref = doc(db, "chats", m.id);
            batch.update(ref, { isRead: true });
        });
        await batch.commit();
    };

    // Scroll boshqaruvi
    const scrollToBottom = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollTo({
                top: scrollRef.current.scrollHeight,
                behavior: 'smooth'
            });
        }
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleScroll = () => {
        if (scrollRef.current) {
            const isTop = scrollRef.current.scrollTop < scrollRef.current.scrollHeight - 800;
            setShowScrollBtn(isTop);
        }
    };

    const handleSend = async () => {
        if (!input.trim() || !auth.currentUser || !selectedMentor?.id) return;

        const chatId = getConsistentChatId(auth.currentUser.uid, selectedMentor.id);
        const textToSend = input.trim();
        setInput(""); 

        const msgData = {
            text: textToSend,
            senderId: auth.currentUser.uid,
            receiverId: selectedMentor.id,
            chatId: chatId,
            senderName: auth.currentUser.displayName || "Student",
            createdAt: serverTimestamp(),
            isRead: false,
            type: "text"
        };

        try {
            await addDoc(collection(db, "chats"), msgData);
        } catch (error) {
            message.error("Xabar yuborilmadi!");
            setInput(textToSend);
        }
    };

    return (
        <Layout style={{ height: '100vh', background: '#f0f2f5' }}>
            <Header style={{ 
                background: '#fff', 
                padding: '0 16px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                height: '70px', 
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)', 
                zIndex: 10 
            }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <Button icon={<ArrowLeftOutlined />} type="text" shape="circle" onClick={() => navigate(-1)} />
                    <Badge dot status="success" offset={[-5, 30]}>
                        <Avatar size={45} src={selectedMentor?.img} style={{ marginLeft: 8, border: '2px solid #722ed1' }} />
                    </Badge>
                    <div style={{ marginLeft: 12, lineHeight: '1.2' }}>
                        <Title level={5} style={{ margin: 0 }}>{selectedMentor?.name || "Mentor"}</Title>
                        <Text type="success" style={{ fontSize: 12 }}>● onlayn</Text>
                    </div>
                </div>
                <Space>
                    <Tooltip title="Qidirish">
                        <Button type="text" shape="circle" icon={<MoreOutlined style={{ fontSize: 20 }} />} />
                    </Tooltip>
                </Space>
            </Header>

            <Content style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
                <div 
                    ref={scrollRef} 
                    onScroll={handleScroll}
                    style={{ 
                        flex: 1, 
                        overflowY: 'auto', 
                        padding: '20px', 
                        background: '#e5ddd5', // WhatsApp uslubidagi fon
                        backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")',
                        backgroundSize: '400px'
                    }}
                >
                    {loading ? (
                        <div style={{ textAlign: 'center', marginTop: 50 }}><Spin size="large" /></div>
                    ) : messages.length === 0 ? (
                        <div style={{ textAlign: 'center', marginTop: 50 }}>
                            <Card style={{ borderRadius: 15, display: 'inline-block', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                                <Text strong>👋 Suhbatni boshlang!</Text><br/>
                                <Text type="secondary">Xavfsizlik maqsadida suhbatlaringiz himoyalangan.</Text>
                            </Card>
                        </div>
                    ) : (
                        messages.map((msg, index) => {
                            const isMe = msg.senderId === auth.currentUser.uid;
                            return (
                                <div key={msg.id} style={{ 
                                    display: 'flex', 
                                    justifyContent: isMe ? 'flex-end' : 'flex-start', 
                                    marginBottom: 8,
                                    animation: 'fadeIn 0.3s ease'
                                }}>
                                    <div style={{ 
                                        padding: '8px 12px', 
                                        background: isMe ? '#dcf8c6' : '#fff', 
                                        borderRadius: isMe ? '12px 12px 0 12px' : '12px 12px 12px 0',
                                        maxWidth: '80%',
                                        minWidth: '60px',
                                        boxShadow: '0 1px 1px rgba(0,0,0,0.1)',
                                        position: 'relative'
                                    }}>
                                        <div style={{ fontSize: 14, color: '#303030', wordBreak: 'break-word', paddingBottom: '10px' }}>
                                            {msg.text}
                                        </div>
                                        <div style={{ 
                                            fontSize: 10, 
                                            position: 'absolute',
                                            bottom: 4,
                                            right: 8,
                                            color: '#8c8c8c', 
                                            display: 'flex', 
                                            alignItems: 'center', 
                                            gap: 4 
                                        }}>
                                            {msg.createdAt?.toDate ? 
                                                msg.createdAt.toDate().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '...'
                                            }
                                            {isMe && (
                                                msg.isRead ? 
                                                <DoubleRightOutlined style={{ color: '#34B7F1', fontSize: 12 }} /> : 
                                                <CheckOutlined style={{ fontSize: 12 }} />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>

                {/* Pastga tushish tugmasi */}
                {showScrollBtn && (
                    <Button 
                        shape="circle" 
                        icon={<VerticalAlignBottomOutlined />} 
                        onClick={scrollToBottom}
                        style={{ position: 'absolute', bottom: 90, right: 20, zIndex: 100, boxShadow: '0 2px 10px rgba(0,0,0,0.2)' }}
                    />
                )}

                {/* Footer Input qismi */}
                <div style={{ padding: '12px 16px', background: '#f0f2f5', borderTop: '1px solid #dcdcdc' }}>
                    <Space size="middle" style={{ width: '100%', display: 'flex' }}>
                        <Tooltip title="Fayl biriktirish">
                            <Button icon={<PaperClipOutlined />} type="text" shape="circle" size="large" />
                        </Tooltip>
                        
                        <Input 
                            value={input} 
                            onChange={e => setInput(e.target.value)} 
                            onPressEnter={handleSend}
                            placeholder="Xabar yozing..." 
                            size="large"
                            autoSize={{ minRows: 1, maxRows: 4 }}
                            suffix={<SmileOutlined style={{ color: '#bfbfbf', cursor: 'pointer' }} />}
                            style={{ 
                                borderRadius: '24px', 
                                border: 'none', 
                                padding: '8px 16px',
                                flex: 1
                            }}
                        />

                        {input.trim() ? (
                            <Button 
                                type="primary" 
                                shape="circle"
                                size="large"
                                icon={<SendOutlined />} 
                                onClick={handleSend}
                                style={{ background: '#008069', border: 'none' }}
                            />
                        ) : (
                            <Button 
                                type="default" 
                                shape="circle"
                                size="large"
                                icon={<MoreOutlined />} 
                            />
                        )}
                    </Space>
                </div>
            </Content>

            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .ant-input:focus { box-shadow: none !important; }
            `}</style>
        </Layout>
    );
};

export default MentorPage;