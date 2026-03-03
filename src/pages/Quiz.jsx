import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Card, Button, Progress, Typography, Radio, Space, message, Result, Statistic, Row, Col, Divider } from 'antd';
import { CheckCircleFilled, CrownFilled, VideoCameraOutlined, RobotOutlined, UserOutlined, ThunderboltOutlined } from '@ant-design/icons';
import { motion, AnimatePresence } from 'framer-motion';
// Firebase importlari qo'shildi
import { auth, db } from '../firebase';
import { doc, updateDoc } from 'firebase/firestore';

const { Title, Text } = Typography;

// ... quizData va prepareQuestions o'zgarishsiz qoladi ...
const quizData = {
    Stress: [
        { q: "Oxirgi vaqtda kutilmagan hodisalar tufayli asbiylashish holati kuzatildimi?", options: [{t: "Aslo", s: 0}, {t: "Kamdan-kam", s: 1}, {t: "Tez-tez", s: 2}, {t: "Doim", s: 3}] },
        { q: "Hayotingizdagi muhim narsalarni nazorat qila olmayotgandek his qilasizmi?", options: [{t: "Yo'q", s: 0}, {t: "Biroz", s: 1}, {t: "Ha", s: 2}, {t: "Juda kuchli", s: 3}] },
        { q: "Asabiy taranglik tufayli boshingiz yoki yelkangizda og'riq sezasizmi?", options: [{t: "Yo'q", s: 0}, {t: "Ba'zan", s: 1}, {t: "Ko'pincha", s: 2}, {t: "Har kuni", s: 3}] },
        { q: "Ish yoki o'qishdagi majburiyatlar sizni charchatib qo'yyaptimi?", options: [{t: "Yo'q, zavq olaman", s: 0}, {t: "Biroz charchoq bor", s: 1}, {t: "Ha, charchayapman", s: 2}, {t: "Tugashini xohlayman", s: 3}] },
        { q: "Dam olish va chalg'ishga vaqt topa olyapsizmi?", options: [{t: "Albatta", s: 0}, {t: "Ba'zan", s: 1}, {t: "Juda kam", s: 2}, {t: "Umuman yo'q", s: 3}] },
        { q: "Kichik muammolarga ham haddan tashqari hissiy munosabat bildiryapsizmi?", options: [{t: "Yo'q", s: 0}, {t: "Kamdan-kam", s: 1}, {t: "Tez-tez", s: 2}, {t: "Doim", s: 3}] },
        { q: "Diqqatni jamlashda qiyinchiliklarga duch kelyapsizmi?", options: [{t: "Yo'q", s: 0}, {t: "Ba'zan", s: 1}, {t: "Ko'pincha", s: 2}, {t: "Doim shunday", s: 3}] },
        { q: "Ishtahangizda keskin o'zgarish (kamayish yoki ko'payish) bormi?", options: [{t: "Hammasi joyida", s: 0}, {t: "Biroz o'zgardi", s: 1}, {t: "Sezilarli", s: 2}, {t: "Juda kuchli", s: 3}] },
        { q: "Tez charchash va holsizlik sizni qiynayaptimi?", options: [{t: "Yo'q", s: 0}, {t: "Ba'zan", s: 1}, {t: "Tez-tez", s: 2}, {t: "Doim", s: 3}] },
        { q: "Kelajakdagi rejalaringiz sizni xavotirga solyaptimi?", options: [{t: "Yo'q, ishonchim komil", s: 0}, {t: "Biroz", s: 1}, {t: "Ha, qo'rqyapman", s: 2}, {t: "Vahimaga tushyapman", s: 3}] }
    ],
    Depressiya: [
        { q: "Narsalarga bo'lgan qiziqishingiz yoki zavqlanishingiz pasayganmi?", options: [{t: "Yo'q", s: 0}, {t: "Biroz", s: 1}, {t: "Ha", s: 2}, {t: "Umuman qiziqish yo'q", s: 3}] },
        { q: "O'zingizni tushkun, ma'yus yoki umidsiz his qilyapsizmi?", options: [{t: "Yo'q", s: 0}, {t: "Ba'zan", s: 1}, {t: "Ko'pincha", s: 2}, {t: "Har doim", s: 3}] },
        { q: "Uyqu rejimi qanday (ko'p uxlash yoki uyqusizlik)?", options: [{t: "Yaxshi", s: 0}, {t: "Biroz buzilgan", s: 1}, {t: "Yomon", s: 2}, {t: "Juda yomon", s: 3}] },
        { q: "O'zingizni muvaffaqiyatsiz yoki oilangizni uyatga qo'ygandek his qilasizmi?", options: [{t: "Aslo", s: 0}, {t: "Ba'zan", s: 1}, {t: "Tez-tez", s: 2}, {t: "Doim", s: 3}] },
        { q: "Gazeta o'qish yoki TV ko'rish kabi ishlarga diqqat qila olyapsizmi?", options: [{t: "Ha, bemalol", s: 0}, {t: "Biroz qiyin", s: 1}, {t: "Qiyin", s: 2}, {t: "Umuman ilojsiz", s: 3}] },
        { q: "Harakatlaringiz sekinlashganmi yoki aksincha, juda bezovtasizmi?", options: [{t: "O'zgarish yo'q", s: 0}, {t: "Biroz sezilyapti", s: 1}, {t: "Aniq sezilyapti", s: 2}, {t: "Juda keskin", s: 3}] },
        { q: "Hayot mazmuni haqida salbiy o'ylarga borasizmi?", options: [{t: "Yo'q", s: 0}, {t: "Kamdan-kam", s: 1}, {t: "Tez-tez", s: 2}, {t: "Doim", s: 3}] },
        { q: "Odamlar bilan muloqot qilishdan qochyapsizmi?", options: [{t: "Yo'q", s: 0}, {t: "Biroz", s: 1}, {t: "Ha", s: 2}, {t: "Yolg'izlikni afzal ko'raman", s: 3}] },
        { q: "O'zingizni aybdor his qilish tuyg'usi kuchlimi?", options: [{t: "Yo'q", s: 0}, {t: "Ba'zan", s: 1}, {t: "Ha", s: 2}, {t: "Har bir narsada", s: 3}] },
        { q: "Ertangi kunga nisbatan ishonchingiz qolmaganmi?", options: [{t: "Ishonchim bor", s: 0}, {t: "Ikkilanyapman", s: 1}, {t: "Ishonchim kam", s: 2}, {t: "Umuman yo'q", s: 3}] }
    ],
    Munosabatlar: [
        { q: "Sherigingiz yoki yaqiningiz bilan tushunmovchiliklar qanchalik ko'p bo'ladi?", options: [{t: "Kamdan-kam", s: 0}, {t: "Ba'zan", s: 1}, {t: "Tez-tez", s: 2}, {t: "Doimiy janjal", s: 3}] },
        { q: "Munosabatlarda o'z fikringizni erkin ayta olasizmi?", options: [{t: "Ha, albatta", s: 0}, {t: "Ba'zan tortinaman", s: 1}, {t: "Qiyin", s: 2}, {t: "Yo'q, qo'rqaman", s: 3}] },
        { q: "Sizga nisbatan hissiy bosim (manipulyatsiya) sezilyaptimi?", options: [{t: "Yo'q", s: 0}, {t: "Ba'zan", s: 1}, {t: "Ha", s: 2}, {t: "Doimiy ravishda", s: 3}] },
        { q: "Yaqiningiz sizga yetarlicha vaqt ajratyaptimi?", options: [{t: "Ha, yetarli", s: 0}, {t: "Ba'zan kamlik qiladi", s: 1}, {t: "Yo'q, deyarli yo'q", s: 2}, {t: "O'zimni yolg'iz his qilaman", s: 3}] },
        { q: "Ishonch masalasi sizni qiynaydimi?", options: [{t: "To'liq ishonaman", s: 0}, {t: "Biroz shubhalar bor", s: 1}, {t: "Ishonch yo'qolgan", s: 2}, {t: "Doimiy shubhadaman", s: 3}] },
        { q: "Munosabatlaringiz kelajagiga ishonasizmi?", options: [{t: "Ha", s: 0}, {t: "Umid qilaman", s: 1}, {t: "Shubham bor", s: 2}, {t: "Kelajak ko'rmayapman", s: 3}] },
        { q: "Sizni eshitishlarini va tushunishlarini his qilasizmi?", options: [{t: "Doim", s: 0}, {t: "Ba'zan", s: 1}, {t: "Kamdan-kam", s: 2}, {t: "Hech qachon", s: 3}] },
        { q: "Birgalikda qaror qabul qilasizlarmi?", options: [{t: "Har doim", s: 0}, {t: "Ba'zan", s: 1}, {t: "Faqat u/men", s: 2}, {t: "Mening fikrim muhim emas", s: 3}] },
        { q: "Munosabatlarda o'zingizni baxtli his qilyapsizmi?", options: [{t: "Juda baxtliman", s: 0}, {t: "O'rtacha", s: 1}, {t: "Baxtsizman", s: 2}, {t: "Juda azobdaman", s: 3}] },
        { q: "Yaqiningizning xatolarini kechirish siz uchun qanchalik qiyin?", options: [{t: "Oson", s: 0}, {t: "Vaqt kerak", s: 1}, {t: "Qiyin", s: 2}, {t: "Kechira olmayman", s: 3}] }
    ],
    Boshqa: [
        { q: "O'z ustingizda ishlash uchun xohish bormi?", options: [{t: "Kuchli xohish", s: 0}, {t: "Biroz bor", s: 1}, {t: "Kamroq", s: 2}, {t: "Umuman yo'q", s: 3}] },
        { q: "Kun davomida kayfiyatingiz keskin o'zgaradimi?", options: [{t: "Barqaror", s: 0}, {t: "Biroz o'zgaradi", s: 1}, {t: "Tez-tez", s: 2}, {t: "Nazorat qilib bo'lmaydi", s: 3}] },
        { q: "O'z qadriyatlaringizga mos hayot kechiryapsizmi?", options: [{t: "Ha", s: 0}, {t: "Qisman", s: 1}, {t: "Yo'q", s: 2}, {t: "Adashib qolgandekman", s: 3}] },
        { q: "Yangi bilimlarni o'zlashtirish sizga zavq beradimi?", options: [{t: "Ha, juda", s: 0}, {t: "Ba'zan", s: 1}, {t: "Qiyinchilik bilan", s: 2}, {t: "Yo'q", s: 3}] },
        { q: "Ijtimoiy tarmoqlar kayfiyatingizga salbiy ta'sir qilyaptimi?", options: [{t: "Yo'q", s: 0}, {t: "Biroz", s: 1}, {t: "Ha, ko'p", s: 2}, {t: "Juda kuchli", s: 3}] },
        { q: "Sog'lig'ingiz haqida qayg'urasizmi?", options: [{t: "Ha, muntazam", s: 0}, {t: "Ba'zan", s: 1}, {t: "Faqat og'riganda", s: 2}, {t: "Umuman yo'q", s: 3}] },
        { q: "O'z aybingizni tan olish sizga qiyinmi?", options: [{t: "Oson", s: 0}, {t: "Biroz qiyin", s: 1}, {t: "Qiyin", s: 2}, {t: "Juda qiyin", s: 3}] },
        { q: "Maqsadsizlik sizni qiynayaptimi?", options: [{t: "Maqsadlarim aniq", s: 0}, {t: "Izlanyapman", s: 1}, {t: "Ha, qiynayapti", s: 2}, {t: "Tushkunlikdaman", s: 3}] },
        { q: "O'tmishdagi xatolar hayotingizga xalaqit beryaptimi?", options: [{t: "Yo'q", s: 0}, {t: "Ba'zan", s: 1}, {t: "Ha, ko'p", s: 2}, {t: "Doimiy azob", s: 3}] },
        { q: "O'zingizni sevish darajangiz qanday?", options: [{t: "Yuqori", s: 0}, {t: "O'rtacha", s: 1}, {t: "Past", s: 2}, {t: "O'zimdan nafratlanaman", s: 3}] }
    ]
};

const prepareQuestions = (cat) => {
    const base = quizData[cat] || quizData.Stress;
    const shuffled = [...base].sort(() => 0.5 - Math.random());
    while (shuffled.length < 10) {
        shuffled.push({ 
            q: `${shuffled.length + 1}-qo'shimcha tahlil savoli: O'zingizni qanday his qilyapsiz?`, 
            options: [{t: "Yaxshi", s: 0}, {t: "O'rtacha", s: 1}, {t: "Yomon", s: 2}, {t: "Juda yomon", s: 3}] 
        });
    }
    return shuffled.slice(0, 10);
};

const Quiz = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const category = location.state?.category || "Stress";

    const [questions, setQuestions] = useState([]);
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState({});
    const [isFinished, setIsFinished] = useState(false);
    const [score, setScore] = useState(0);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setQuestions(prepareQuestions(category));
    }, [category]);

    // BEPUL TARIFNI TANLASH VA PROFILGA O'TISH
    const handleFreePlan = async () => {
        setLoading(true);
        try {
            const user = auth.currentUser;
            if (user) {
                const userRef = doc(db, "users", user.uid);
                await updateDoc(userRef, {
                    plan: 'free',
                    lastScore: score,
                    lastCategory: category
                });
                message.success("Bepul tarif faollashtirildi!");
                navigate('/profile');
            } else {
                message.error("Tizimga kirmagansiz!");
                navigate('/login');
            }
        } catch (error) {
            console.error(error);
            message.error("Ma'lumotni saqlashda xatolik.");
        } finally {
            setLoading(false);
        }
    };

    const handleNext = () => {
        if (answers[currentStep] === undefined) {
            return message.warning("Iltimos, davom etish uchun javobni tanlang!");
        }

        if (currentStep < questions.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            const total = Object.values(answers).reduce((a, b) => a + b, 0);
            setScore(total);
            setIsFinished(true);
        }
    };

    const getResultStatus = (val) => {
        if (val <= 10) return { title: "Yaxshi", desc: "Ruhiy holatingiz barqaror. O'zingizga g'amxo'rlik qilishda davom eting.", color: "#52c41a" };
        if (val <= 25) return { title: "E'tibor talab", desc: "Biroz charchoq yoki xavotir bor. Mutaxassis tavsiyasi foydali bo'lishi mumkin.", color: "#faad14" };
        return { title: "Jiddiy", desc: "Sizga mutaxassis yordami zarur deb hisoblaymiz. Iltimos, profilaktikani boshlang.", color: "#f5222d" };
    };

    if (questions.length === 0) return null;

    if (isFinished) {
        const result = getResultStatus(score);
        return (
            <div style={{ padding: '60px 20px', background: '#f0f2f5', minHeight: '100vh' }}>
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                    <Card style={{ maxWidth: 900, margin: '0 auto', borderRadius: 30, boxShadow: '0 20px 50px rgba(0,0,0,0.1)' }}>
                        <Result
                            status={score > 25 ? "warning" : "success"}
                            title={<span style={{ fontSize: 32, fontWeight: 800, color: result.color }}>{result.title}</span>}
                            subTitle={<Text style={{ fontSize: 18 }}>{result.desc}</Text>}
                            extra={<Statistic title="Umumiy ball" value={score} suffix="/ 45" valueStyle={{ color: '#1890ff', fontWeight: 700 }} />}
                        />

                        <Divider style={{ margin: '40px 0' }}>Siz uchun takliflarimiz</Divider>

                        <Row gutter={[24, 24]}>
                            {/* BEPUL TARIF */}
                            <Col xs={24} md={12}>
                                <Card 
                                    hoverable
                                    style={{ height: '100%', borderRadius: 20, border: '1px solid #d9d9d9' }}
                                    title={<Title level={4}><ThunderboltOutlined /> Bepul</Title>}
                                >
                                    <Title level={2}>0 <small style={{ fontSize: 14 }}>so'm</small></Title>
                                    <ul style={{ listStyle: 'none', padding: 0, marginTop: 20 }}>
                                        <li style={{ marginBottom: 12 }}><CheckCircleFilled style={{ color: '#52c41a' }} /> Kundalik testlar</li>
                                        <li style={{ marginBottom: 12 }}><CheckCircleFilled style={{ color: '#52c41a' }} /> Chatbot bilan suhbat</li>
                                        <li style={{ marginBottom: 12, color: '#bfbfbf' }}><CheckCircleFilled /> Real mentor (yo'q)</li>
                                        <li style={{ color: '#bfbfbf' }}><CheckCircleFilled /> Video darslar (yo'q)</li>
                                    </ul>
                                    <Button 
                                        block 
                                        size="large" 
                                        loading={loading}
                                        style={{ marginTop: 20, borderRadius: 10 }}
                                        onClick={handleFreePlan} // Bepul tarif funksiyasi
                                    >
                                        Bepul davom etish
                                    </Button>
                                </Card>
                            </Col>

                            {/* PULLIK TARIF */}
                            <Col xs={24} md={12}>
                                <Card 
                                    hoverable
                                    style={{ height: '100%', borderRadius: 20, border: '2px solid #1890ff', background: '#f0f7ff' }}
                                    title={<Title level={4} style={{ color: '#1890ff' }}><CrownFilled /> Premium</Title>}
                                >
                                    <Title level={2}>50,000 <small style={{ fontSize: 14 }}>so'm / oy</small></Title>
                                    <ul style={{ listStyle: 'none', padding: 0, marginTop: 20 }}>
                                        <li style={{ marginBottom: 12 }}><UserOutlined style={{ color: '#1890ff' }} /> <b>Real Mentor</b> bilan suhbatlar</li>
                                        <li style={{ marginBottom: 12 }}><RobotOutlined style={{ color: '#1890ff' }} /> AI integratsiyalashgan tahlil</li>
                                        <li style={{ marginBottom: 12 }}><VideoCameraOutlined style={{ color: '#1890ff' }} /> Eksklyuziv video darslar</li>
                                        <li><CheckCircleFilled style={{ color: '#1890ff' }} /> Barcha online testlar</li>
                                    </ul>
                                    <Button 
                                        type="primary" 
                                        block 
                                        size="large" 
                                        style={{ marginTop: 20, borderRadius: 10, fontWeight: 700, height: 45 }}
                                        onClick={() => navigate('/payment', { state: { score: score } })}
                                    >
                                        Premiumga o'tish
                                    </Button>
                                </Card>
                            </Col>
                        </Row>

                        <div style={{ textAlign: 'center', marginTop: 40 }}>
                            <Button type="link" onClick={() => navigate('/')}>Asosiy sahifaga qaytish</Button>
                        </div>
                    </Card>
                </motion.div>
            </div>
        );
    }

    return (
        <div style={{ padding: '40px 20px', minHeight: '100vh', background: '#f8fafc' }}>
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                <Title level={3} style={{ textAlign: 'center', marginBottom: 30 }}>
                    {category} bo'yicha tahlil
                </Title>
                
                <Progress percent={Math.round((currentStep / questions.length) * 100)} status="active" />

                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentStep}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                    >
                        <Card bordered={false} style={{ borderRadius: 20, marginTop: 20, boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}>
                            <Text type="secondary">Savol: {currentStep + 1} / {questions.length}</Text>
                            <Title level={4} style={{ marginTop: 10, marginBottom: 25 }}>{questions[currentStep].q}</Title>

                            <Radio.Group 
                                onChange={(e) => setAnswers({ ...answers, [currentStep]: e.target.value })} 
                                value={answers[currentStep]}
                                style={{ width: '100%' }}
                            >
                                <Space direction="vertical" style={{ width: '100%' }}>
                                    {questions[currentStep].options.map((opt, idx) => (
                                        <Radio.Button 
                                            key={idx} 
                                            value={opt.s}
                                            style={{ 
                                                width: '100%', height: 'auto', padding: '12px 20px', borderRadius: 10, marginBottom: 8,
                                                background: answers[currentStep] === opt.s ? '#f0f7ff' : '#fff'
                                            }}
                                        >
                                            {opt.t}
                                        </Radio.Button>
                                    ))}
                                </Space>
                            </Radio.Group>

                            <div style={{ marginTop: 30, textAlign: 'right' }}>
                                <Button type="primary" size="large" onClick={handleNext} style={{ borderRadius: 10, padding: '0 40px' }}>
                                    {currentStep === questions.length - 1 ? "Natijani ko'rish" : "Keyingisi"}
                                </Button>
                            </div>
                        </Card>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Quiz;