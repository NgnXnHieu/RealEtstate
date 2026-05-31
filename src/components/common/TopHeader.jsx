import React from 'react';
import { Box, Stack, Typography, Avatar, Container } from '@mui/material';
import AssessmentIcon from '@mui/icons-material/Assessment';
import PersonIcon from '@mui/icons-material/Person';
import CircleIcon from '@mui/icons-material/Circle';
import MenuIcon from '@mui/icons-material/Menu';

export default function TopHeader() {
    return (
        <Box
            sx={{
                bgcolor: 'white',
                borderBottom: '1px solid #eaeaea',
                position: 'sticky',
                top: 0,
                zIndex: 1100,
                background: '#ffffff'
            }}
        >
            <Container maxWidth="xl">
                {/* CHUYỂN THÀNH BOX GRID ĐỂ ĐIỀU KHIỂN ĐÚNG TRỤC TÂM */}
                <Box
                    sx={{
                        display: 'grid',
                        // xs: Chia 2 ô (Mã nguồn cũ tự thích ứng khi menu giữa ẩn)
                        // md: Chia 3 ô đối xứng chuẩn toán học: 1 phần - Tự động - 1 phần
                        gridTemplateColumns: { xs: 'auto 1fr', md: '1fr auto 1fr' },
                        alignItems: 'center',
                        height: 70
                    }}
                >
                    {/* CỤM 1: LOGO BÊN TRÁI */}
                    <Box sx={{ display: 'flex', justifyContent: 'flex-start' }}>
                        <AssessmentIcon
                            sx={{
                                color: '#1a6ebd',
                                fontSize: { xs: 36, md: 36 },
                                cursor: 'pointer'
                            }}
                        />
                    </Box>

                    {/* CỤM 2: MENU TRUNG TÂM (ĐÃ ĐƯỢC CĂN GIỮA TUYỆT ĐỐI) */}
                    <Stack
                        direction="row"
                        spacing={6}
                        sx={{
                            display: { xs: 'none', md: 'flex' },
                            justifySelf: 'center' // Lệnh quan trọng: Ép khối này đứng giữa ô lưới trung tâm
                        }}
                    >
                        {['GIỚI THIỆU', 'DỰ ÁN'].map((menu) => (
                            <Typography
                                key={menu}
                                variant="body2"
                                sx={{
                                    color: '#666',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    '&:hover': { color: '#1a6ebd' }
                                }}
                            >
                                {menu}
                            </Typography>
                        ))}
                    </Stack>

                    {/* CỤM 3: TRẠNG THÁI ONLINE & ICON GÓC PHẢI */}
                    <Stack
                        direction="row"
                        spacing={{ xs: 1.5, md: 3 }}
                        sx={{
                            alignItems: "center",
                            justifySelf: 'end' // Lệnh quan trọng: Ép toàn bộ cụm này dạt hẳn về mép phải
                        }}
                    >
                        {/* Trạng thái Online */}
                        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                            <Box
                                sx={{
                                    width: 18,
                                    height: 18,
                                    borderRadius: '50%',
                                    bgcolor: '#dcfce7',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                <CircleIcon sx={{ color: '#00c853', fontSize: 10 }} />
                            </Box>

                            <Typography
                                variant="body2"
                                sx={{
                                    color: '#333',
                                    fontSize: '0.85rem'
                                }}
                            >
                                100 người đang Online
                            </Typography>
                        </Stack>

                        {/* 1. Avatar chứa Icon user (Chỉ hiện PC) */}
                        <Avatar
                            sx={{
                                background: 'linear-gradient(to right, #1b4d9c, #3ecdf1)',
                                width: 36,
                                height: 36,
                                cursor: 'pointer',
                                display: { xs: 'none', md: 'flex' }
                            }}
                        >
                            <PersonIcon sx={{ fontSize: 24, color: 'white' }} />
                        </Avatar>

                        {/* 2. Biểu tượng 3 gạch Menu (Chỉ hiện Mobile) */}
                        <MenuIcon
                            sx={{
                                color: '#1a6ebd',
                                fontSize: 32,
                                cursor: 'pointer',
                                display: { xs: 'block', md: 'none' }
                            }}
                        />
                    </Stack>
                </Box>
            </Container>
        </Box >
    );
}