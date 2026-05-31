import React from 'react';
import { Box } from '@mui/material';
// Đã xóa import useState vì Swiper tự quản lý active state

// 1. Import các component của Swiper React
import { Swiper, SwiperSlide } from 'swiper/react';

// 2. Import CSS mặc định của Swiper
import 'swiper/css';
import 'swiper/css/pagination';

// 3. Import các module cần thiết
import { Pagination, Autoplay } from 'swiper/modules';

export default function BannerCarousel({ banners = [] }) {
    // Mảng giả lập chứa các link ảnh banner của bạn
    banners = [
        "https://th.bing.com/th/id/R.f10bc90b0f26195c04dd3102a32df9a1?rik=n8CHsbAWwey9Zw&riu=http%3a%2f%2fsangiaodichvinhomes.com.vn%2fwp-content%2fuploads%2f2022%2f10%2fVINHOMES-OCEAN-PARK-3-THE-CROWN.jpg&ehk=Am0ZfwQXLGqPJTC9lyZ%2bapZEYNvAaNUHKpFnik9zLFQ%3d&risl=&pid=ImgRaw&r=0",
        "https://tse4.mm.bing.net/th/id/OIP.IiN_NcboicEK7aHfRy7vTQHaEO?r=0&cb=thfvnextfalcon&w=2450&h=1400&rs=1&pid=ImgDetMain&o=7&rm=3",
        "https://tse3.mm.bing.net/th/id/OIP.LPswGQNJKWdoSDAfHO-OtwHaFj?r=0&cb=thfvnextfalcon&w=1920&h=1440&rs=1&pid=ImgDetMain&o=7&rm=3"
    ];

    return (
        <Box
            sx={{
                mt: 3,
                width: '100%',
                height: { xs: '250px', md: '500px' },
                position: 'relative',

                // CSS TÙY CHỈNH CHO PHẦN CHẤM TRÒN (PAGINATION)
                '& .swiper-pagination-bullet': {
                    width: '8px',
                    height: '8px',
                    backgroundColor: 'white', // Đổi màu chấm tròn ở đây
                    opacity: 0.7,
                    transition: 'all 0.3s ease', // Hiệu ứng kéo dài mượt mà
                },
                '& .swiper-pagination-bullet-active': {
                    width: '24px', // Kéo dài ra thành thanh ngang
                    borderRadius: '4px', // Bo góc nhẹ
                    backgroundColor: '#00B4D8', // Màu của thanh ngang khi đang active (bạn có thể đổi theo màu dự án)
                    opacity: 1,
                }
            }}
        >
            <Swiper
                modules={[Pagination, Autoplay]}
                spaceBetween={0}
                slidesPerView={1}
                loop={true}
                autoplay={{
                    delay: 4000,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                style={{ width: '100%', height: '100%' }}
            >
                {banners.map((img, index) => (
                    <SwiperSlide key={index}>
                        <Box
                            component="img"
                            src={img}
                            alt={`Banner ${index + 1}`}
                            sx={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                borderRadius: { xs: 0, md: '16px' }
                            }}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        </Box>
    );
}