import React from 'react';
import {
    Box, Stack, Typography, Select, MenuItem, Pagination,
    useMediaQuery, useTheme // 1. Import thêm hook nhận diện màn hình
} from '@mui/material';

export default function PaginationBar({
    currentPage = 1,
    totalPages = 20,
    onPageChange
}) {
    // 2. Khai báo hook nhận diện màn hình Mobile
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm')); // Sẽ trả về 'true' nếu màn hình là xs

    const handleSelectChange = (event) => {
        if (onPageChange) {
            onPageChange(event.target.value);
        }
    };

    const handlePaginationChange = (event, value) => {
        if (onPageChange) {
            onPageChange(value);
        }
    };

    return (
        <Box
            sx={{
                width: '100%',
                pt: 2.5,
                pb: 1,
                borderTop: '1px solid #eaeaea',
                display: 'flex',
                flexDirection: { xs: 'column-reverse', md: 'row' },
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 2
            }}
        >
            {/* =========================================
                CỤM BÊN TRÁI: CHỌN TRANG BẰNG DROPDOWN 
            ========================================= */}
            <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                <Typography variant="body2" sx={{ color: '#444', fontWeight: 500 }}>
                    Trang
                </Typography>

                <Select
                    value={currentPage}
                    onChange={handleSelectChange}
                    size="small"
                    MenuProps={{
                        PaperProps: { style: { maxHeight: 200 } }
                    }}
                    sx={{
                        width: 75,
                        height: 36,
                        borderRadius: 1.5,
                        backgroundColor: '#fff',
                        '& .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#ddd',
                        },
                        '&:hover .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#aaa',
                        },
                        '& .MuiSelect-select': {
                            py: 0.5,
                            fontWeight: 500
                        }
                    }}
                >
                    {[...Array(totalPages)].map((_, index) => (
                        <MenuItem key={index + 1} value={index + 1}>
                            {index + 1}
                        </MenuItem>
                    ))}
                </Select>

                <Typography variant="body2" sx={{ color: '#666' }}>
                    Của {totalPages}
                </Typography>
            </Stack>

            {/* =========================================
                CỤM BÊN PHẢI: DẢI NÚT PHÂN TRANG 
            ========================================= */}
            <Pagination
                count={totalPages}
                page={currentPage}
                onChange={handlePaginationChange}
                shape="rounded"

                // 3. LOGIC RESPONSIVE CHO CÁC NÚT:
                showFirstButton // Chỉ hiện nút « trên PC, ẩn trên Mobile
                showLastButton  // Chỉ hiện nút » trên PC, ẩn trên Mobile
                siblingCount={isMobile ? 0 : 1} // Mobile hiển thị ít số trang lân cận hơn
                boundaryCount={1}

                sx={{
                    '& .MuiPaginationItem-root': {
                        bgcolor: '#f0f2f8',
                        color: '#666',
                        fontWeight: 500,
                        // 4. THU NHỎ KÍCH THƯỚC NÚT TRÊN MOBILE
                        margin: { xs: '0 2px', sm: '0 3px' },
                        height: { xs: 32, sm: 36 },
                        minWidth: { xs: 30, sm: 36 },

                        border: 'none',
                        borderRadius: 1.5,
                        transition: 'all 0.2s',

                        '&:hover': {
                            bgcolor: '#e2e8f0',
                        },

                        '&.Mui-selected': {
                            bgcolor: '#314da7 !important',
                            color: '#ffffff',
                            fontWeight: 'bold',
                            boxShadow: '0 2px 6px rgba(49, 77, 167, 0.3)',
                            '&:hover': {
                                bgcolor: '#243a85 !important',
                            }
                        }
                    },
                    '& .MuiPaginationItem-ellipsis': {
                        bgcolor: 'transparent',
                        color: '#999'
                    }
                }}
            />
        </Box>
    );
}