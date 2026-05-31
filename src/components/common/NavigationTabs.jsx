import React, { useEffect, useRef } from 'react';
import { Box, Typography } from '@mui/material';

export default function NavigationTabs({ tabs = [], activeTab, onTabChange }) {
    // 1. Khởi tạo một Ref để kiểm soát và điều khiển khung cuộn ngoài cùng
    const containerRef = useRef(null);

    // 2. Hook tự động điều chỉnh thanh cuộn khi activeTab thay đổi hoặc khi load trang
    useEffect(() => {
        if (containerRef.current) {
            // Tìm kiếm phần tử con bên trong đang có thuộc tính data-active="true"
            const activeChild = containerRef.current.querySelector('[data-active="true"]');

            if (activeChild) {
                // Ra lệnh cho trình duyệt tự động cuộn mượt mà mục đó vào tầm nhìn
                activeChild.scrollIntoView({
                    behavior: 'smooth', // Cuộn mượt mà (chuyển động lướt êm)
                    block: 'nearest',   // Giữ nguyên vị trí trục dọc (không làm cuộn trang lên xuống)
                    inline: 'center'    // ĐỈNH CAO UX: Ép mục được chọn luôn nhảy vào CHÍNH GIỮA màn hình
                });
            }
        }
    }, [activeTab]); // Mỗi khi activeTab thay đổi, hàm này sẽ tự động chạy lại

    return (
        <Box
            ref={containerRef} // Gắn Ref vào đây để useEffect có thể can thiệp điều khiển thanh cuộn
            sx={{
                width: '100%',
                background: 'linear-gradient(to right, #295bc3, #00c6ff)',
                borderRadius: 2,
                p: 0.8,
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                mb: 4,

                // Kích hoạt cuộn ngang và ẩn scrollbar xám mặc định
                overflowX: 'auto',
                '&::-webkit-scrollbar': {
                    display: 'none'
                },
                msOverflowStyle: 'none',
                scrollbarWidth: 'none',
            }}
        >
            {tabs.map((tab) => {
                const isActive = activeTab === tab.id;

                return (
                    <Box
                        key={tab.id}
                        onClick={() => onTabChange(tab.id)}

                        // 3. ĐÁNH DẤU PHẦN TỬ: Thêm attribute này để giúp hàm querySelector ở trên 
                        // nhận diện chính xác thẻ nào đang là Active một cách dễ dàng
                        data-active={isActive}

                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1.2,
                            px: { xs: 2.5, lg: 3 },
                            py: 1.2,
                            borderRadius: '50px',
                            cursor: 'pointer',
                            bgcolor: isActive ? '#314da7' : 'transparent',
                            color: 'white',
                            whiteSpace: 'nowrap',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                                bgcolor: isActive ? '#314da7' : 'rgba(255, 255, 255, 0.15)'
                            }
                        }}
                    >
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                '& > svg': { fontSize: 20 }
                            }}
                        >
                            {tab.icon}
                        </Box>

                        <Typography
                            variant="body2"
                            sx={{
                                fontWeight: isActive ? 600 : 400,
                                fontSize: '0.9rem'
                            }}
                        >
                            {tab.label}
                        </Typography>
                    </Box>
                );
            })}
        </Box>
    );
}