import React from 'react';
import { Breadcrumbs, Link, Typography, Box } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

export default function BreadcrumbNav({ paths = [] }) {
    return (
        <Box sx={{ mb: 1 }}>
            <Breadcrumbs
                // Dùng icon mũi tên nhỏ làm dấu ngăn cách giữa các cấp đường dẫn
                separator={<NavigateNextIcon sx={{ fontSize: { xs: 14, lg: 16 } }} />}
                aria-label="breadcrumb"
                sx={{
                    // Responsive cỡ chữ: Trên iPhone chữ nhỏ vừa vặn, trên PC chữ rõ nét
                    fontSize: { xs: '0.75rem', lg: '0.85rem' },
                    '& .MuiBreadcrumbs-li': {
                        lineHeight: 1.5
                    }
                }}
            >
                {paths.map((path, index) => {
                    // Kiểm tra xem đây có phải là phần tử cuối cùng của mảng không
                    const isLast = index === paths.length - 1;

                    // Nếu là phần tử cuối cùng (Trang hiện tại): Hiện chữ đậm, màu tối và KHÔNG bấm được
                    if (isLast) {
                        return (
                            <Typography
                                key={index}
                                sx={{
                                    color: 'text.primary',
                                    fontWeight: 'bold'
                                }}
                            >
                                {path.label}
                            </Typography>
                        );
                    }

                    // Nếu là các cấp cha bên ngoài: Hiện link màu xanh, có hiệu ứng hover gạch chân
                    return (
                        <Link
                            key={index}
                            underline="hover"
                            color="primary"
                            href={path.url || '#'}
                            sx={{
                                cursor: 'pointer',
                                fontWeight: 500
                            }}
                        >
                            {path.label}
                        </Link>
                    );
                })}
            </Breadcrumbs>
        </Box>
    );
}