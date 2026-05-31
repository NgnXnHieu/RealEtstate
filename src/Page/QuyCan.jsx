import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';

// Import các Component dùng trong trang
import BreadcrumbNav from '../components/common/BreadcrumbNav';
import PageHeader from '../components/common/PageHeader';
import HeroBanner from '../components/common/HeroBanner';
import NavigationTabs from '../components/common/NavigationTabs';
import ListingSection from '../features/listings/ListingSection';

// Import Icons
import GridViewIcon from '@mui/icons-material/GridView';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ExploreIcon from '@mui/icons-material/Explore';
import MapIcon from '@mui/icons-material/Map';
import DomainIcon from '@mui/icons-material/Domain';
import DescriptionIcon from '@mui/icons-material/Description';
import LanguageIcon from '@mui/icons-material/Language';

export default function QuyCan() {
    // 1. Trạng thái của activeTab
    const [activeTab, setActiveTab] = useState('quy-can');

    // 2. Mock dữ liệu tabs
    const tabsData = [
        { id: 'tong-quan', label: 'Tổng quan', icon: <GridViewIcon /> },
        { id: 'vi-tri', label: 'Vị trí', icon: <LocationOnIcon /> },
        { id: 'phan-khu', label: 'Phân khu', icon: <ExploreIcon /> },
        { id: 'mat-bang', label: 'Mặt bằng quỹ căn', icon: <MapIcon /> },
        { id: 'quy-can', label: 'Quỹ căn', icon: <DomainIcon /> },
        { id: 'chinh-sach', label: 'Chính sách bán hàng', icon: <DescriptionIcon /> },
        { id: 'tin-tuc', label: 'Tin tức', icon: <LanguageIcon /> },
    ];

    // 3. Mock đường dẫn và thông tin dự án
    const realEstateBreadcrumbs = [
        { label: 'Dự án', url: '/' },
        { label: 'Vinhomes Ocean Park 3', url: '/vinhomes-ocean-park-3' }
    ];
    const projectTitle = "Vinhomes Ocean Park 3";
    const projectDescription = "Theo dõi thông tin chi tiết và bảng giá, mặt bằng, tiến độ và chính sách bán hàng dự án VINHOMES OCEAN PARK 3.";
    const bannerImages = [
        "https://th.bing.com/th/id/R.f10bc90b0f26195c04dd3102a32df9a1?rik=n8CHsbAWwey9Zw&riu=http%3a%2f%2fsangiaodichvinhomes.com.vn%2fwp-content%2fuploads%2f2022%2f10%2fVINHOMES-OCEAN-PARK-3-THE-CROWN.jpg&ehk=Am0ZfwQXLGqPJTC9lyZ%2bapZEYNvAaNUHKpFnik9zLFQ%3d&risl=&pid=ImgRaw&r=0",
        "https://tse4.mm.bing.net/th/id/OIP.IiN_NcboicEK7aHfRy7vTQHaEO?r=0&cb=thfvnextfalcon&w=2450&h=1400&rs=1&pid=ImgDetMain&o=7&rm=3",
        "https://tse3.mm.bing.net/th/id/OIP.LPswGQNJKWdoSDAfHO-OtwHaFj?r=0&cb=thfvnextfalcon&w=1920&h=1440&rs=1&pid=ImgDetMain&o=7&rm=3"
    ];

    // 4. Hàm xử lý khi click tab
    const handleTabChange = (tabId) => {
        setActiveTab(tabId);
    };

    return (
        <Box>
            <BreadcrumbNav paths={realEstateBreadcrumbs} />

            <PageHeader
                title={projectTitle}
                description={projectDescription}
            />

            <HeroBanner bannerImages={bannerImages} altText="Vinhomes Ocean Park 3 Banner" />

            <NavigationTabs
                tabs={tabsData}
                activeTab={activeTab}
                onTabChange={handleTabChange}
            />

            {/* KHU VỰC HIỂN THỊ NỘI DUNG THEO TAB VỪA CHỌN */}
            <Box>
                {activeTab === 'quy-can' && <ListingSection />}
                {activeTab === 'tong-quan' && <Typography>Nội dung Tổng quan đang cập nhật...</Typography>}
                {activeTab === 'vi-tri' && <Typography>Nội dung Vị trí đang cập nhật...</Typography>}
            </Box>
        </Box>
    );
}