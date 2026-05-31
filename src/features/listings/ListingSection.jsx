import React, { useState } from 'react';
import { Box, Paper } from '@mui/material';

// Import 3 mảnh ghép UI đã tạo
import FilterBar from './FilterBar';
import PropertyTable from '../../components/table/PropertyTable';
import PaginationBar from '../../components/common/PaginationBar';
import { useEffect } from 'react';
import LoginForm from '../../components/common/LoginForm';

export default function ListingSection() {
    //State quản lý việc đã đăng nhập hay chưa (để hiển thị form đăng nhập hoặc bảng dữ liệu)
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    // Quản lý state cho phân trang (PaginationBar cần dùng)
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = 20;
    //State bộ lọc
    const [filters, setFilters] = useState({
        sort: 'macdinh',
        status: 'tatca',
    });
    //Mock dữ liệu các dòng trong bảng
    const mockRows = [
        { id: 1, code: 'PB19-19', price: '20.2 tỷ', type: 'Shophouse', landArea: '100m²', buildArea: '500m²', direction: 'Đông nam', zone: 'Phân khu 1', status: 'Còn hàng', isHot: true },
        { id: 2, code: 'PB19-19', price: '20.2 tỷ', type: 'Shophouse', landArea: '100m²', buildArea: '500m²', direction: 'Đông nam', zone: 'Phân khu 1', status: 'Còn hàng', isHot: true },
        { id: 3, code: 'PB19-19', price: '20.2 tỷ', type: 'Shophouse', landArea: '100m²', buildArea: '500m²', direction: 'Đông nam', zone: 'Phân khu 1', status: 'Còn hàng', isHot: false },
        { id: 4, code: 'PB19-19', price: '20.2 tỷ', type: 'Shophouse', landArea: '100m²', buildArea: '500m²', direction: 'Đông nam', zone: 'Phân khu 1', status: 'Còn hàng', isHot: false },
        { id: 5, code: 'PB19-19', price: '20.2 tỷ', type: 'Shophouse', landArea: '100m²', buildArea: '500m²', direction: 'Đông nam', zone: 'Phân khu 1', status: 'Đã bán', isHot: false },
        { id: 6, code: 'PB19-19', price: '20.2 tỷ', type: 'Shophouse', landArea: '100m²', buildArea: '500m²', direction: 'Đông nam', zone: 'Phân khu 1', status: 'Đã bán', isHot: false },
        { id: 7, code: 'PB19-19', price: '20.2 tỷ', type: 'Shophouse', landArea: '100m²', buildArea: '500m²', direction: 'Đông nam', zone: 'Phân khu 1', status: 'Còn hàng', isHot: false },
        { id: 8, code: 'PB19-19', price: '20.2 tỷ', type: 'Shophouse', landArea: '100m²', buildArea: '500m²', direction: 'Đông nam', zone: 'Phân khu 1', status: 'Còn hàng', isHot: false },
        { id: 9, code: 'PB19-19', price: '20.2 tỷ', type: 'Shophouse', landArea: '100m²', buildArea: '500m²', direction: 'Đông nam', zone: 'Phân khu 1', status: 'Đã bán', isHot: false },
        { id: 10, code: 'PB19-19', price: '20.2 tỷ', type: 'Shophouse', landArea: '100m²', buildArea: '500m²', direction: 'Đông nam', zone: 'Phân khu 1', status: 'Đã bán', isHot: false },
        { id: 11, code: 'PB19-19', price: '20.2 tỷ', type: 'Shophouse', landArea: '100m²', buildArea: '500m²', direction: 'Đông nam', zone: 'Phân khu 1', status: 'Còn hàng', isHot: false },
        { id: 12, code: 'PB19-19', price: '20.2 tỷ', type: 'Shophouse', landArea: '100m²', buildArea: '500m²', direction: 'Đông nam', zone: 'Phân khu 1', status: 'Còn hàng', isHot: false },
        { id: 13, code: 'PB19-19', price: '20.2 tỷ', type: 'Shophouse', landArea: '100m²', buildArea: '500m²', direction: 'Đông nam', zone: 'Phân khu 1', status: 'Đã bán', isHot: false },
        { id: 14, code: 'PB19-19', price: '20.2 tỷ', type: 'Shophouse', landArea: '100m²', buildArea: '500m²', direction: 'Đông nam', zone: 'Phân khu 1', status: 'Đã bán', isHot: false },

    ];
    // State Quản lý Dữ liệu hiển thị trên Bảng
    const [tableData, setTableData] = useState(mockRows);


    // Hàm xử lý chuyển trang
    const handlePageChange = (newPage) => {
        setCurrentPage(newPage);
    };

    // Hàm nhận tín hiệu khi đổi Filter (Sắp xếp, Trạng thái...)
    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);
        setCurrentPage(1);
    };

    //Chạy lần đầu và khi filters, curerntPage đổi
    useEffect(() => {
        if (isAuthenticated) {
            console.log("✅ Đã đăng nhập: Đang gọi API lấy dữ liệu thật với thông số:", { page: currentPage, filters: filters });
            //Gọi Api rồi set Data
            setTableData(mockRows);
        } else {
            console.log("🚫 Không có quyền truy cập: Hủy gọi API, hiển thị dữ liệu giả");
            // Render ra một bảng mock để làm nền phía sau lớp mờ
            setTableData(mockRows);
        }

    }, [filters, currentPage, isAuthenticated]);

    return (
        <Box sx={{ width: '100%', mb: 6, position: 'relative' }}>
            {/* Khung viền ngoài cùng bo tròn, đổ bóng nhẹ */}
            <Paper
                elevation={0}
                sx={{
                    width: '100%',
                    borderRadius: 2,
                    overflow: 'hidden',
                    // Logic hiệu ứng tàng hình:
                    filter: !isAuthenticated ? 'blur(6px)' : 'none',
                    opacity: !isAuthenticated ? 0.6 : 1,
                    pointerEvents: !isAuthenticated ? 'none' : 'auto',
                    userSelect: !isAuthenticated ? 'none' : 'auto',
                    transition: 'all 0.3s ease-in-out'
                }}
            >
                {/* 1. KHU VỰC TÌM KIẾM & LỌC */}
                <FilterBar
                    currentFilters={filters}
                    onFilterChange={handleFilterChange}
                />

                {/* 2. KHU VỰC BẢNG DỮ LIỆU */}
                <PropertyTable rowsData={tableData} />

                {/* 3. KHU VỰC ĐIỀU HƯỚNG TRANG (Cấp phát padding xung quanh cho đẹp) */}
                <Box sx={{ px: 3, pb: 3 }}>
                    <PaginationBar
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={handlePageChange}
                    />
                </Box>

            </Paper>

            {!isAuthenticated && (
                <Box
                    sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 10,
                        backgroundColor: 'rgba(255, 255, 255, 0.2)', // Nền trong suốt xíu để hòa quyện với lớp blur
                        paddingBottom: '5%' // Đẩy form lên cao một xíu cho đẹp
                    }}
                >
                    {/* Truyền hàm đổi trạng thái vào LoginForm */}
                    <LoginForm onLoginSuccess={() => setIsAuthenticated(true)} />
                </Box>
            )}
        </Box>
    );
}