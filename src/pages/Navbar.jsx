import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Layout, Menu, Button, Drawer } from 'antd';
import { MenuOutlined, LocalPhone } from '@mui/icons-material';
import { motion } from 'framer-motion';
import Logo from "../Blue_and_Black_Minimalist_Brand_Logo-removebg-preview.png"
import Logi from "../logi.png"
import Log from "../image.png"
const { Header } = Layout;

const Navbar = () => {
    const [visible, setVisible] = useState(false);
    const location = useLocation();

    const menuItems = [
        { label: <Link to="/">Asosiy</Link>, key: '/' },
        { label: <Link to="/services">Xizmatlar</Link>, key: '/services' },
        { label: <Link to="/psychologists">Psixologlar</Link>, key: '/psychologists' },
        { label: <Link to="/blog">Blog</Link>, key: '/blog' },
    ];

    return (
        <Header style={{ 
            position: 'fixed', zIndex: 1000, width: '100%', 
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            background: '#F4F4F4', backdropFilter: 'blur(15px)',
            borderBottom: '1px solid #f0f0f0', padding: '0 10px' 
        }}>
            {/* LOGO */}
            <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                style={{ color: '#4A90E2', fontWeight: '800', fontSize: '24px', letterSpacing: '-1px', cursor: 'pointer' }}
            >
                <Link to="/" style={{ color: 'inherit' }}><img style={{width:"160px",height:"70px"}} src={Log}/></Link>
            </motion.div>

            {/* DESKTOP MENU */}
            <Menu 
                mode="horizontal" 
                selectedKeys={[location.pathname]} 
                items={menuItems}
                style={{ 
                    flex: 1, border: 'none', background: 'transparent', 
                    justifyContent: 'center', fontWeight: 500, minWidth: 0 
                }}
                className="desktop-menu"
            />

            {/* BOG'LANISH TUGMASI (Desktop) */}
            <div className="nav-button" style={{ display: 'flex', gap: '10px', padding:"0 50px" }}>
                <Button type="primary" shape="round" size="large" icon={<LocalPhone />}>
                    +998 502218773
                </Button>
                
                {/* MOBIL MENU UCHUN TUGMA */}
                <Button 
                    className="mobile-menu-btn"
                    icon={<MenuOutlined />} 
                    onClick={() => setVisible(true)}
                    style={{ display: 'none', alignItems: 'center', justifyContent: 'center' }}
                />
            </div>

            {/* MOBIL DRAWER (Yon menyu) */}
            <Drawer
                title="Menyu"
                placement="right"
                onClose={() => setVisible(false)}
                open={visible}
            >
                <Menu 
                    mode="vertical" 
                    selectedKeys={[location.pathname]} 
                    items={menuItems} 
                    onClick={() => setVisible(false)}
                    style={{ border: 'none' }}
                />
            </Drawer>

            {/* Mobil menyu tugmasini ko'rsatish uchun kichik CSS */}
            <style>{`
                @media (max-width: 768px) {
                    .desktop-menu { display: none !important; }
                    .mobile-menu-btn { display: flex !important; }
                    .nav-button { align-items: center; }
                    .nav-button .ant-btn-primary { display: none; }
                }
            `}</style>
        </Header>
    );
};

export default Navbar;