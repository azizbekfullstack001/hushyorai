import React, { useState, useEffect } from 'react';
import { 
    Layout, Table, Tag, Space, Button, Avatar, 
    Select, Typography, Popconfirm, message, Card, Input, Tooltip 
} from 'antd';
import { 
    DeleteOutlined, EditOutlined, UserOutlined, 
    SearchOutlined, CrownOutlined, TeamOutlined, LockOutlined 
} from '@ant-design/icons';
import { db } from '../firebase'; 
import { collection, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore';

const { Header, Content } = Layout;
const { Title, Text } = Typography;
const { Option } = Select;

const AdminPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchText, setSearchText] = useState('');

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const querySnapshot = await getDocs(collection(db, "users"));
            const usersList = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setUsers(usersList);
        } catch (error) {
            message.error("Ma'lumotlarni yuklashda xatolik!");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchUsers(); }, []);

    const handleRoleChange = async (userId, newRole) => {
        try {
            const userRef = doc(db, "users", userId);
            await updateDoc(userRef, { role: newRole });
            message.success(`Rol muvaffaqiyatli yangilandi: ${newRole}`);
            fetchUsers();
        } catch (error) {
            message.error("Xatolik yuz berdi");
        }
    };

    const handleDelete = async (userId) => {
        try {
            await deleteDoc(doc(db, "users", userId));
            message.success("Foydalanuvchi o'chirildi");
            setUsers(users.filter(user => user.id !== userId));
        } catch (error) {
            message.error("O'chirishda xatolik");
        }
    };

    const columns = [
        {
            title: 'Foydalanuvchi',
            key: 'user_info',
            render: (_, record) => (
                <Space>
                    <Avatar src={record.photoURL} icon={<UserOutlined />} />
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <Text strong>{record.displayName || "Ismsiz"}</Text>
                        <Text type="secondary" style={{ fontSize: '12px' }}>{record.email}</Text>
                    </div>
                </Space>
            ),
        },
        {
            title: 'Tarif',
            dataIndex: 'plan',
            key: 'plan',
            render: (plan) => (
                <Tag color={plan === 'pro' ? 'gold' : 'default'} style={{ borderRadius: '10px' }}>
                    {plan === 'pro' ? <CrownOutlined /> : null} {plan?.toUpperCase() || 'FREE'}
                </Tag>
            ),
        },
        {
            title: 'Rol Tayinlash',
            key: 'role_select',
            render: (_, record) => {
                const isFreeUser = record.plan !== 'pro'; // Bepul user ekanligini tekshirish
                
                return (
                    <Space>
                        <Select 
                            defaultValue={isFreeUser ? 'user' : (record.role || 'student')} 
                            style={{ width: 130 }} 
                            disabled={isFreeUser} // Bepul foydalanuvchi bo'lsa bloklash
                            onChange={(value) => handleRoleChange(record.id, value)}
                        >
                            <Option value="student">Student</Option>
                            <Option value="mentor">Mentor</Option>
                            <Option value="admin">Admin</Option>
                        </Select>
                        {isFreeUser && (
                            <Tooltip title="Bepul tarifdagi foydalanuvchi rolini o'zgartirib bo'lmaydi">
                                <LockOutlined style={{ color: '#bfbfbf' }} />
                            </Tooltip>
                        )}
                    </Space>
                );
            },
        },
        {
            title: 'Hozirgi Status',
            key: 'status_tag',
            render: (_, record) => {
                const role = record.plan !== 'pro' ? 'user' : (record.role || 'student');
                let color = 'blue';
                if (role === 'mentor') color = 'purple';
                if (role === 'admin') color = 'red';
                if (role === 'user') color = 'default';

                return <Tag color={color}>{role.toUpperCase()}</Tag>;
            },
        },
        {
            title: 'Amallar',
            key: 'actions',
            render: (_, record) => (
                <Space>
                    <Popconfirm title="O'chirishni tasdiqlaysizmi?" onConfirm={() => handleDelete(record.id)}>
                        <Button icon={<DeleteOutlined />} danger type="text" />
                    </Popconfirm>
                    <Button icon={<EditOutlined />} type="text" />
                </Space>
            ),
        },
    ];

    return (
        <Layout style={{ minHeight: '100vh', background: '#f4f7fe' }}>
            <Header style={{ background: '#fff', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #e8e8e8' }}>
                <Title level={4} style={{ margin: 0, color: '#1890ff' }}>Hushyor AI Admin Panel</Title>
                <Avatar icon={<UserOutlined />} />
            </Header>
            
            <Content style={{ padding: '40px' }}>
                <Card bordered={false} style={{ borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
                    <div style={{ marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <Title level={2} style={{ marginBottom: '5px' }}>Foydalanuvchilar</Title>
                            <Text type="secondary">Tizimdagi barcha foydalanuvchilarni boshqarish va rollar tayinlash</Text>
                        </div>
                        <Input 
                            placeholder="Qidiruv..." 
                            prefix={<SearchOutlined />} 
                            style={{ width: 300, borderRadius: '10px' }}
                            onChange={e => setSearchText(e.target.value)}
                        />
                    </div>

                    <Table 
                        columns={columns} 
                        dataSource={users.filter(u => 
                            u.displayName?.toLowerCase().includes(searchText.toLowerCase()) || 
                            u.email?.toLowerCase().includes(searchText.toLowerCase())
                        )} 
                        loading={loading}
                        rowKey="id"
                        pagination={{ pageSize: 7 }}
                    />
                </Card>
            </Content>
        </Layout>
    );
};

export default AdminPage;