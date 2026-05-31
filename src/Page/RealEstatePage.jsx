import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import TopHeader from '../components/common/TopHeader';
import Footer from '../components/common/Footer';
import BreadcrumbNav from '../components/common/BreadcrumbNav';
import PageHeader from '../components/common/PageHeader';
import HeroBanner from '../components/common/HeroBanner';
import { useState, useEffect } from 'react';
import NavigationTabs from '../components/common/NavigationTabs';
import GridViewIcon from '@mui/icons-material/GridView';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ExploreIcon from '@mui/icons-material/Explore';
import MapIcon from '@mui/icons-material/Map';
import DomainIcon from '@mui/icons-material/Domain';
import DescriptionIcon from '@mui/icons-material/Description';
import LanguageIcon from '@mui/icons-material/Language';
import FilterBar from '../features/listings/FilterBar';
import ListingSection from '../features/listings/ListingSection';
import QuyCan from './QuyCan';
import { Outlet } from 'react-router-dom';
export default function RealEstatePage() {
    //Trạng thái của activeTab
    const [activeTab, setActiveTab] = useState('quy-can');

    //Mock dữ liệu tabs
    const tabsData = [
        { id: 'tong-quan', label: 'Tổng quan', icon: <GridViewIcon /> },
        { id: 'vi-tri', label: 'Vị trí', icon: <LocationOnIcon /> },
        { id: 'phan-khu', label: 'Phân khu', icon: <ExploreIcon /> },
        { id: 'mat-bang', label: 'Mặt bằng quỹ căn', icon: <MapIcon /> },
        { id: 'quy-can', label: 'Quỹ căn', icon: <DomainIcon /> },
        { id: 'chinh-sach', label: 'Chính sách bán hàng', icon: <DescriptionIcon /> },
        { id: 'tin-tuc', label: 'Tin tức', icon: <LanguageIcon /> },
    ];

    //Mock đường dẫn
    const realEstateBreadcrumbs = [
        { label: 'Dự án', url: '/' },
        { label: 'Vinhomes Ocean Park 3', url: '/vinhomes-ocean-park-3' }
    ];
    const projectTitle = "Vinhomes Ocean Park 3";
    const projectDescription = "Theo dõi thông tin chi tiết và bảng giá, mặt bằng, tiến độ và chính sách bán hàng dự án VINHOMES OCEAN PARK 3.";
    const bannerImageUrl = "https://th.bing.com/th/id/R.f10bc90b0f26195c04dd3102a32df9a1?rik=n8CHsbAWwey9Zw&riu=http%3a%2f%2fsangiaodichvinhomes.com.vn%2fwp-content%2fuploads%2f2022%2f10%2fVINHOMES-OCEAN-PARK-3-THE-CROWN.jpg&ehk=Am0ZfwQXLGqPJTC9lyZ%2bapZEYNvAaNUHKpFnik9zLFQ%3d&risl=&pid=ImgRaw&r=0";





    // Hàm xử lý khi người dùng click vào một tab bất kỳ
    const handleTabChange = (tabId) => {
        setActiveTab(tabId);
        // Sau này bạn có thể thêm logic cuộn trang (scroll to section) ở đây
    };
    return (
        // Dùng Flexbox hướng dọc (column) và minHeight để ép Footer luôn nằm dưới đáy trang
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>

            {/* 1. THANH HEADER TRÊN CÙNG */}
            <TopHeader />

            {/* 2. KHU VỰC NỘI DUNG CHÍNH (Tạm thời để chữ để test khung) */}
            <Container maxWidth="lg" sx={{ pt: 4, pb: 6, flex: 1 }}>
                <Outlet />
            </Container>

            {/* 3. CHÂN TRANG */}
            <Footer />

        </Box>
    );
}