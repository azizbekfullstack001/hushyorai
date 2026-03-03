import React, { useState, useEffect, useRef } from 'react';
import { 
    Layout, Input, Button, Avatar, Typography, 
    Spin, App, Space, Badge, Tooltip, Dropdown 
} from 'antd';
import { 
    SendOutlined, ArrowLeftOutlined, UserOutlined, 
    PictureOutlined, MoreOutlined, DeleteOutlined 
} from '@ant-design/icons';
import { useLocation, useNavigate } from 'react-router-dom';
import { db, auth } from '../firebase';
import { 
    collection, addDoc, query, where, orderBy, 
    onSnapshot, serverTimestamp, doc, getDoc, writeBatch, deleteDoc, updateDoc
} from 'firebase/firestore';

const { Header, Content, Footer } = Layout;
const { Text, Title } = Typography;

const Chat = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { message, modal } = App.useApp();
    
    const { receiverId } = location.state || {}; 
    
    const [messages, setMessages] = useState([]);
    const [inputText, setInputText] = useState('');
    const [loading, setLoading] = useState(true);
    const [studentData, setStudentData] = useState(null);
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef(null);

    const getConsistentChatId = (uid1, uid2) => [uid1, uid2].sort().join('_');

    // 1. Foydalanuvchi ma'lumotlari
    useEffect(() => {
        if (!receiverId) {
            message.error("Foydalanuvchi topilmadi");
            navigate(-1);
            return;
        }

        const fetchStudent = async () => {
            try {
                const docSnap = await getDoc(doc(db, "users", receiverId));
                if (docSnap.exists()) setStudentData(docSnap.data());
            } catch (error) {
                console.error(error);
            }
        };
        fetchStudent();
    }, [receiverId]);

    // 2. Real-time xabarlar va Yozish indikatori
    useEffect(() => {
        if (!auth.currentUser || !receiverId) return;

        const chatId = getConsistentChatId(auth.currentUser.uid, receiverId);
        const q = query(
            collection(db, "chats"),
            where("chatId", "==", chatId),
            orderBy("createdAt", "asc")
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const msgs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setMessages(msgs);
            setLoading(false);
        });

        // Typing statusni eshitish (user statusidan)
        const typingUnsub = onSnapshot(doc(db, "users", receiverId), (doc) => {
            setIsTyping(doc.data()?.typingTo === auth.currentUser.uid);
        });

        return () => { unsubscribe(); typingUnsub(); };
    }, [receiverId]);

    // 3. Xabar yuborish va Typing statusni yangilash
    const handleTyping = (e) => {
        setInputText(e.target.value);
        // Bu yerda Firebase-da typing statusni yangilash mantiqini qo'shish mumkin
    };

    const handleSendMessage = async () => {
        if (!inputText.trim() || !auth.currentUser || !receiverId) return;

        const textToSend = inputText.trim();
        setInputText('');

        try {
            await addDoc(collection(db, "chats"), {
                text: textToSend,
                senderId: auth.currentUser.uid,
                receiverId: receiverId,
                senderName: auth.currentUser.displayName || "User",
                chatId: getConsistentChatId(auth.currentUser.uid, receiverId), 
                createdAt: serverTimestamp(),
                isRead: false,
                type: 'text'
            });
            scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
        } catch (error) {
            message.error("Xabar yuborilmadi");
        }
    };

    // 4. Xabarni o'chirish
    const handleDeleteMessage = (msgId) => {
        modal.confirm({
            title: "Xabarni o'chirish",
            content: "Haqiqatan ham bu xabarni o'chirmoqchimisiz?",
            onOk: async () => {
                await deleteDoc(doc(db, "chats", msgId));
                message.success("Xabar o'chirildi");
            }
        });
    };

    // 5. Sanani formatlash (Bugun, Kecha)
    const formatMessageDate = (timestamp) => {
        if (!timestamp) return "";
        const date = timestamp.toDate();
        const today = new Date();
        if (date.toDateString() === today.toDateString()) return "Bugun";
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        if (date.toDateString() === yesterday.toDateString()) return "Kecha";
        return date.toLocaleDateString();
    };

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                <Spin size="large" tip="Xabarlar yuklanmoqda..." />
            </div>
        );
    }

    return (
        <Layout style={{ height: '100vh' }}>
            <Header style={{ 
                background: '#fff', display: 'flex', alignItems: 'center', 
                padding: '0 20px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', zIndex: 10 
            }}>
                <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)} type="text" shape="circle" />
                <Badge dot status={studentData?.isOnline ? "success" : "default"} offset={[-5, 35]}>
                    <Avatar size={45} src={studentData?.photoURL} icon={<UserOutlined />} style={{ marginLeft: 10, backgroundColor: '#722ed1' }} />
                </Badge>
                <div style={{ marginLeft: 15, flex: 1 }}>
                    <Title level={5} style={{ margin: 0 }}>{studentData?.displayName || "Foydalanuvchi"}</Title>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                        {isTyping ? <Text type="success">yozmoqda...</Text> : (studentData?.isOnline ? "Onlayn" : "Oflayn")}
                    </Text>
                </div>
            </Header>

            <Content style={{ 
                padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column',
                background: '#e5ddd5', backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")' 
            }}>
                {messages.map((msg, index) => {
                    const isMine = msg.senderId === auth.currentUser?.uid;
                    const showDate = index === 0 || formatMessageDate(messages[index-1].createdAt) !== formatMessageDate(msg.createdAt);

                    return (
                        <React.Fragment key={msg.id}>
                            {showDate && (
                                <div style={{ textAlign: 'center', margin: '20px 0' }}>
                                    <Text style={{ background: '#d1e4fc', padding: '2px 10px', borderRadius: 10, fontSize: 11 }}>
                                        {formatMessageDate(msg.createdAt)}
                                    </Text>
                                </div>
                            )}
                            <div style={{ display: 'flex', justifyContent: isMine ? 'flex-end' : 'flex-start', marginBottom: 10 }}>
                                <Dropdown 
                                    menu={{ items: [{ key: '1', label: "O'chirish", icon: <DeleteOutlined />, danger: true, onClick: () => handleDeleteMessage(msg.id) }] }} 
                                    trigger={isMine ? ['contextMenu'] : []}
                                >
                                    <div style={{
                                        maxWidth: '75%', padding: '8px 15px', borderRadius: isMine ? '15px 15px 0 15px' : '15px 15px 15px 0',
                                        background: isMine ? '#dcf8c6' : '#fff', boxShadow: '0 1px 2px rgba(0,0,0,0.1)', position: 'relative'
                                    }}>
                                        <Text>{msg.text}</Text>
                                        <div style={{ fontSize: '10px', textAlign: 'right', color: '#8c8c8c', marginTop: 4, display: 'flex', gap: 4, justifyContent: 'flex-end' }}>
                                            {msg.createdAt?.toDate()?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            {isMine && <span style={{ color: msg.isRead ? '#34B7F1' : '#bfbfbf' }}>{msg.isRead ? '✓✓' : '✓'}</span>}
                                        </div>
                                    </div>
                                </Dropdown>
                            </div>
                        </React.Fragment>
                    );
                })}
                <div ref={scrollRef} />
            </Content>

            <Footer style={{ background: '#f0f2f5', padding: '10px 20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#fff', padding: '5px 15px', borderRadius: '25px' }}>
                    <Tooltip title="Rasm yuklash">
                        <Button icon={<PictureOutlined />} type="text" shape="circle" />
                    </Tooltip>
                    <Input.TextArea 
                        placeholder="Xabar yozing..." 
                        value={inputText}
                        onChange={handleTyping}
                        onPressEnter={(e) => { if(!e.shiftKey) { e.preventDefault(); handleSendMessage(); } }}
                        autoSize={{ minRows: 1, maxRows: 4 }}
                        style={{ border: 'none', resize: 'none', boxShadow: 'none' }}
                    />
                    <Button 
                        type="primary" 
                        shape="circle" 
                        icon={<SendOutlined />} 
                        onClick={handleSendMessage} 
                        disabled={!inputText.trim()}
                        style={{ minWidth: '40px' }}
                    />
                </div>
            </Footer>
        </Layout>
    );
};

export default Chat;