import React from 'react';
import { Box, Container, Typography, Stack, IconButton } from '@mui/material';
import AssessmentIcon from '@mui/icons-material/Assessment';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import FacebookIcon from '@mui/icons-material/Facebook';
import YouTubeIcon from '@mui/icons-material/YouTube';
import InstagramIcon from '@mui/icons-material/Instagram';
import TikTokIcon from '@mui/icons-material/MusicNote'; // Dùng tạm icon này cho TikTok
import TwitterIcon from '@mui/icons-material/Twitter';
import mapImage from '../../assests/mapImage.png'; // Ảnh bản đồ mockup (bạn có thể thay bằng ảnh thật nếu có)

// ==========================================
// 1. COMPONENT CẤP 3: Thẻ thông tin công ty
// ==========================================
function CompanyInfo() {
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {/* Khối Logo (Chỉ có icon giống trên Header) */}
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <AssessmentIcon sx={{ color: 'white', fontSize: 40 }} />
            </Box>

            <Typography variant="body2" sx={{ opacity: 0.9, lineHeight: 1.6, maxWidth: 340 }}>
                Nền tảng công nghệ tiên phong & dẫn đầu lĩnh vực kinh doanh bất động sản tại Việt Nam.
            </Typography>

            {/* Danh sách thông tin liên hệ */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mt: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <PhoneIcon sx={{ fontSize: 18 }} />
                    <Typography variant="body2">0972 72 9999</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <EmailIcon sx={{ fontSize: 18 }} />
                    <Typography variant="body2">contact@gmail.com</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                    <LocationOnIcon sx={{ fontSize: 18, mt: 0.3 }} />
                    <Typography variant="body2" sx={{ lineHeight: 1.5 }}>
                        SB24-36, Sao Biển 24, KĐT Vinhomes Ocean Park, Gia Lâm, TP Hà Nội, Việt Nam
                    </Typography>
                </Box>
            </Box>
        </Box>
    );
}

// ==========================================
// 2. COMPONENT CẤP 3: Đường link & Mạng xã hội
// ==========================================
function FooterLinks() {
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {/* Nhóm Danh mục */}
            <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1.5 }}>
                    Danh mục
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {['Giới thiệu', 'Dự án', 'Liên hệ'].map((item) => (
                        <Typography
                            key={item}
                            variant="body2"
                            sx={{
                                cursor: 'pointer',
                                opacity: 0.8,
                                '&:hover': { opacity: 1, textDecoration: 'underline' }
                            }}
                        >
                            • {item}
                        </Typography>
                    ))}
                </Box>
            </Box>

            {/* Nhóm Kết nối mạng xã hội */}
            <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                    Kết nối
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'row', gap: 0.5, marginLeft: -1 }}>
                    <IconButton color="inherit"><FacebookIcon fontSize="small" /></IconButton>
                    <IconButton color="inherit"><YouTubeIcon fontSize="small" /></IconButton>
                    <IconButton color="inherit"><InstagramIcon fontSize="small" /></IconButton>
                    <IconButton color="inherit"><TikTokIcon fontSize="small" /></IconButton>
                    <IconButton color="inherit"><TwitterIcon fontSize="small" /></IconButton>
                </Box>
            </Box>
        </Box>
    );
}

// ==========================================
// 3. COMPONENT CẤP 3: Khối bản đồ thu nhỏ
// ==========================================
function MiniMap() {
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                Vị trí dự án
            </Typography>
            {/* Khung chứa ảnh bản đồ map vệ tinh */}
            <Box
                sx={{
                    width: '100%',
                    height: 160,
                    borderRadius: 2,
                    overflow: 'hidden',
                    boxShadow: '0px 4px 12px rgba(0,0,0,0.15)',
                    // backgroundImage: 'url("https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=500")', // Ảnh map mockup
                    backgroundImage: `url(${mapImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    border: '2px solid rgba(255,255,255,0.2)'
                }}
            />
        </Box>
    );
}

// ==========================================
// COMPONENT CẤP 2 CHÍNH: FOOTER TOTAL
// ==========================================
// ==========================================
// COMPONENT CẤP 2 CHÍNH: FOOTER TOTAL
// ==========================================
export default function Footer() {
    return (
        <Box
            component="footer"
            sx={{
                bgcolor: '#1a6ebd',
                color: 'white',
                // Responsive Padding: Điện thoại đệm ít (4x8=32px), PC đệm nhiều (6x8=48px)
                pt: { xs: 4, md: 6 },
                pb: 3,
                mt: 'auto',

                // BÍ QUYẾT RESPONSIVE CHIỀU CAO:
                // xs: 'auto' -> Trên điện thoại, cứ tự động dài ra bao nhiêu tùy thích để chứa đủ nội dung.
                // lg: 364 -> Lên màn PC rộng, ép tối thiểu phải cao 364px cho đẹp.
                minHeight: { xs: 'auto', md: 364 },

                boxSizing: 'border-box'
            }}
        >
            <Container
                maxWidth="md"
                // Flexbox này giúp đẩy dòng chữ Bản quyền xuống sát đáy khi minHeight là 364px trên PC
                sx={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
            >
                {/* LƯỚI GRID RESPONSIVE */}
                <Box
                    sx={{
                        display: 'grid',
                        // Cấu hình chuẩn cho 2 mốc theo yêu cầu của bạn:
                        // xs: Dùng 1 cột (1fr) cho điện thoại
                        // lg: Chia 3 cột (1.2 phần - 0.8 phần - 1 phần) cho PC
                        gridTemplateColumns: { xs: '1fr', md: '1.2fr 0.8fr 1fr' },
                        gap: 4,
                        mb: { xs: 4, md: 5 }, // Điện thoại cách lề ít hơn PC một chút
                    }}
                >
                    {/* Cột 1 */}
                    <CompanyInfo />

                    {/* Cột 2 */}
                    <FooterLinks />

                    {/* Cột 3 */}
                    <MiniMap />
                </Box>

                {/* Dòng Bản quyền dưới cùng */}
                <Box
                    sx={{
                        borderTop: '1px solid rgba(255,255,255,0.15)',
                        pt: 3,
                        textAlign: 'center'
                    }}
                >
                    <Typography variant="caption" sx={{ opacity: 0.7, fontSize: '0.8rem' }}>
                        © {new Date().getFullYear()} - Realestate. All rights reserved.
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
}