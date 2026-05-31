import React, { useState } from 'react';
import { Box, Paper, Skeleton, Stack, MobileStepper } from '@mui/material';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';

/**
 * 💡 Giải pháp MUI:
 * Tái tạo bo góc Responsive, Shadow và tỷ lệ 4:1 (pb: '25%')
 * Tùy chỉnh Indicators của MUI thành hình viên thuốc (Pill) màu xanh dài.
 */
export default function HeroBanner({ bannerImages = [], altText = 'Hero Banner', isLoading }) {
    // Quản lý trạng thái slide hiện tại
    const [activeStep, setActiveStep] = useState(0);

    // Dữ liệu mẫu nếu mảng truyền vào rỗng
    const displayImages = bannerImages.length > 0 ? bannerImages : [
        "https://th.bing.com/th/id/R.f10bc90b0f26195c04dd3102a32df9a1?rik=n8CHsbAWwey9Zw&riu=http%3a%2f%2fsangiaodichvinhomes.com.vn%2fwp-content%2fuploads%2f2022%2f10%2fVINHOMES-OCEAN-PARK-3-THE-CROWN.jpg&ehk=Am0ZfwQXLGqPJTC9lyZ%2bapZEYNvAaNUHKpFnik9zLFQ%3d&risl=&pid=ImgRaw&r=0",
        "https://tse4.mm.bing.net/th/id/OIP.IiN_NcboicEK7aHfRy7vTQHaEO?r=0&cb=thfvnextfalcon&w=2450&h=1400&rs=1&pid=ImgDetMain&o=7&rm=3",
        "https://tse3.mm.bing.net/th/id/OIP.LPswGQNJKWdoSDAfHO-OtwHaFj?r=0&cb=thfvnextfalcon&w=1920&h=1440&rs=1&pid=ImgDetMain&o=7&rm=3"
    ];

    // Tổng số slide
    const maxSteps = displayImages.length;

    // 1. TÁI TẠO TRẠNG THÁI LOADING (SKELETON) CỦA BẢN CŨ
    if (isLoading) {
        return (
            <Paper
                elevation={0}
                sx={{
                    width: '100%',
                    mb: 4,
                    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.05)',
                    borderRadius: { xs: 2, lg: 4 }, // xs: 8px, lg: 16px
                    overflow: 'hidden',
                }}
            >
                {/* div con đóng vai trò Skeleton với tỷ lệ 4:1 */}
                <Box sx={{ width: '100%', height: { xs: '200px', md: '725px' }, position: 'relative' }}>
                    <Skeleton
                        variant="rectangular"
                        animation="wave"
                        sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', bgcolor: '#f2f2f2' }}
                    />
                </Box>
            </Paper>
        );
    }

    // 2. GIAO DIỆN CHÍNH: CAROUSEL PHIÊN BẢN MUI TÙY CHỈNH
    return (
        <Paper
            elevation={0}
            className="hero-banner-main-container"
            sx={{
                width: '100%',
                mb: 4,
                boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.05)', // shadow-sm
                borderRadius: { xs: 2, lg: 4 }, // Bo góc responsive ({xs: 2, lg: 4})
                overflow: 'hidden',
                position: 'relative'
            }}
        >
            {/* KHUNG CHỨA ẢNH GIỮ TỶ LỆ 4:1 (pb: 25%) */}
            <Box sx={{ width: '100%', height: { xs: '200px', md: '725px' }, position: 'relative' }}>
                <Box
                    component="img"
                    src={displayImages[activeStep]}
                    alt={`${altText} ${activeStep + 1}`}
                    sx={{
                        // objectFit: 'cover': Giữ ảnh không bị bóp méo
                        objectFit: 'cover',
                        width: '100%',
                        height: '100%',
                        display: 'block',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        // Hiệu ứng mờ dần nhẹ nhàng khi chuyển slide
                        transition: 'opacity 0.5s ease-in-out'
                    }}
                />
            </Box>

            {/* 3. TÙY CHỈNH CÁC CHẤM ĐIỀU HƯỚNG (INDICATORS)
                Sử dụng Stack để gom các chấm và định vị absolute sát đáy
            */}
            <Stack
                direction="row"
                spacing={1.5} // Tăng khoảng cách 1 chút (spacing: 1 -> 1.5)

                sx={{
                    position: 'absolute',
                    bottom: '16px', // Cách đáy 16px
                    width: '100%',
                    zIndex: 1, // Nổi lên trên ảnh,
                    justifyContent: "center"
                }}
            >
                {/* Loop qua mảng để vẽ chấm tròn/thanh ngang */}
                {displayImages.map((_, index) => {
                    const isActive = index === activeStep;

                    return (
                        <Box
                            key={index}
                            onClick={() => setActiveStep(index)}
                            sx={{
                                cursor: 'pointer',
                                // HIỆU ỨNG CHUYỂN ĐỔI: Chấm tròn active sẽ vươn dài ra và co rút lại
                                transition: 'all 0.3s ease-in-out',
                                // Nếu được chọn: Dài 32px. Chưa chọn: Chấm tròn 8px.
                                width: isActive ? '32px' : '8px',
                                height: '8px',
                                // Nếu được chọn: Bo góc dạng viên thuốc. Chưa chọn: Tròn tuyệt đối.
                                borderRadius: isActive ? '6px' : '50%',
                                // Nếu được chọn: Màu xanh thương hiệu. Chưa chọn: Màu trắng.
                                bgcolor: isActive ? '#1a6ebd' : '#fff',
                                // Mờ nhẹ nếu chưa được chọn (Tương đương .carousel-indicators opacity)
                                opacity: isActive ? 1 : 0.6,
                                '&:hover': {
                                    opacity: 1 // Tăng rõ khi rê chuột vào
                                }
                            }}
                        />
                    );
                })}
            </Stack>

        </Paper>
    );
}