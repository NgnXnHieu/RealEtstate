import React from 'react';
import { Box, Typography, Button } from '@mui/material';
// Thay đổi 1: Import đúng icon như trong hình
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

export default function PageHeader({ title, description }) {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                justifyContent: 'space-between',
                alignItems: { xs: 'flex-start', md: 'flex-start' },
                gap: { xs: 2, md: 4 },
                mb: 4,
                width: '100%'
            }}
        >
            {/* CÁNH TRÁI: KHỐI CHỨA TIÊU ĐỀ VÀ MÔ TẢ TĨNH */}
            <Box sx={{ flex: 1 }}>
                <Typography
                    variant="h5"
                    component="h1"
                    sx={{
                        color: '#1a6ebd',
                        fontWeight: 'bold',
                        textTransform: 'uppercase',
                        fontSize: { xs: '1.25rem', md: '1.5rem' },
                        lineHeight: 1.3
                    }}
                >
                    {title}
                </Typography>

                {description && (
                    <Typography
                        variant="body2"
                        sx={{
                            color: '#666',
                            mt: 1,
                            lineHeight: 1.6,
                            maxWidth: { xs: '100%', md: '85%' }
                        }}
                    >
                        {description}
                    </Typography>
                )}
            </Box>

            {/* CÁNH PHẢI: NÚT CHIA SẺ VỚI MÀU GRADIENT VÀ ICON MỚI */}
            <Button
                variant="contained"
                startIcon={<OpenInNewIcon sx={{ fontSize: 18 }} />} // Gắn icon mới vào đây
                size="small"
                sx={{
                    textTransform: 'none',
                    borderRadius: 1.5,
                    boxShadow: 'none',
                    px: 3, // Tăng thêm khoảng cách 2 bên chữ một chút cho giống nút trong ảnh
                    py: 1,
                    // Thay đổi 2: Tạo màu loang từ Trái (Xanh dương) sang Phải (Xanh lơ)
                    background: 'linear-gradient(to right, #205cba, #00c6ff)',

                    whiteSpace: 'nowrap',
                    '&:hover': {
                        // Khi di chuột vào, đảo ngược chiều loang màu để tạo hiệu ứng chuyển động nhẹ
                        background: 'linear-gradient(to right, #1b4d9c, #00a5d4)',
                        boxShadow: '0 4px 12px rgba(0, 198, 255, 0.3)' // Thêm bóng đổ phát sáng nhẹ
                    },
                    width: { xs: '100%', md: 'auto' }
                }}
            >
                Chia sẻ
            </Button>
        </Box>
    );
}