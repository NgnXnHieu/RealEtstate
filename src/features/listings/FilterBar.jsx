import React, { useState } from 'react';
import {
    Box, Stack, Typography, Button, Select, MenuItem,
    TextField, Collapse
} from '@mui/material';
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';

// 1. CẬP NHẬT FILTER FIELD: Thêm prop `value` và `onChange` để kiểm soát dữ liệu
const FilterField = ({ label, placeholder, type = 'select', options = [], value, onChange }) => (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, width: '100%', flex: 1 }}>
        <Typography variant="body2" sx={{ fontWeight: 600, color: '#333', fontSize: '0.8rem' }}>
            {label}
        </Typography>
        {type === 'select' ? (
            <Select
                displayEmpty
                value={value || ""} // Biến thành Controlled Component
                onChange={onChange} // Bắt sự kiện thay đổi
                size="small"
                sx={{
                    bgcolor: 'white',
                    borderRadius: 1,
                    width: '100%',
                    '& .MuiSelect-select': { py: 1, color: '#666', fontSize: '0.85rem' },
                    '& fieldset': { borderColor: '#e0e0e0' }
                }}
            >
                <MenuItem value="" disabled>{placeholder}</MenuItem>
                {options.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                        {option.label}
                    </MenuItem>
                ))}
            </Select>
        ) : (
            <TextField
                placeholder={placeholder}
                value={value || ""} // Biến thành Controlled Component
                onChange={onChange} // Bắt sự kiện thay đổi
                size="small"
                variant="outlined"
                sx={{
                    bgcolor: 'white',
                    width: '100%',
                    '& .MuiInputBase-root': { borderRadius: 1 },
                    '& input': { py: 1, color: '#333', fontSize: '0.85rem' },
                    '& fieldset': { borderColor: '#e0e0e0' }
                }}
            />
        )}
    </Box>
);

// Lưu ý: Khai báo giá trị mặc định cho currentFilters là object rỗng {} để tránh lỗi undefined
export default function FilterBar({ currentFilters = {}, onFilterChange }) {
    const [showAdvanced, setShowAdvanced] = useState(false);

    // 2. STATE LƯU NHÁP: Dành riêng cho khu vực Bộ lọc nâng cao
    const [localAdvanced, setLocalAdvanced] = useState({
        keyword: '',
        phanKhu: '',
        loaiCan: '',
        huongDat: '',
        dienTich: '',
        khoangGia: ''
    });

    // 3. HÀM XỬ LÝ BỘ LỌC CƠ BẢN (Gửi thẳng lên Cha ngay lập tức)
    const handleBasicFilterChange = (field, value) => {
        if (onFilterChange) {
            onFilterChange({
                ...currentFilters,
                [field]: value
            });
        }
    };

    // 4. HÀM XỬ LÝ BỘ LỌC NÂNG CAO (Chỉ lưu nháp vào State nội bộ)
    const handleLocalAdvancedChange = (field, value) => {
        setLocalAdvanced(prev => ({
            ...prev,
            [field]: value
        }));
    };

    // 5. HÀM SUBMIT: Khi người dùng bấm nút "Tìm kiếm"
    const handleSearchSubmit = () => {
        if (onFilterChange) {
            // Gộp cả bộ lọc cơ bản hiện tại và bộ lọc nâng cao gửi lên Cha
            onFilterChange({
                ...currentFilters,
                ...localAdvanced
            });
        }
    };

    const handleCloseAdvancedFilter = () => {
        setShowAdvanced(false)
        setLocalAdvanced({
            keyword: '',
            phanKhu: '',
            loaiCan: '',
            huongDat: '',
            dienTich: '',
            khoangGia: ''
        })
    }

    // ==============================================================
    // MOCK DATA 
    // ==============================================================
    const sortOptions = [
        { value: 'macdinh', label: 'Sắp xếp theo mặc định' },
        { value: 'giatang', label: 'Giá tăng dần' },
        { value: 'giagiam', label: 'Giá giảm dần' }
    ];
    const statusOptions = [
        { value: 'tatca', label: 'Tất cả trạng thái' },
        { value: 'conhang', label: 'Còn hàng' },
        { value: 'daban', label: 'Đã bán' }
    ];
    const phanKhuOptions = [
        { value: 'pk1', label: 'Phân khu 1' },
        { value: 'pk2', label: 'Phân khu 2' },
        { value: 'pk3', label: 'Phân khu 3' }
    ];
    const loaiCanOptions = [
        { value: 'shophouse', label: 'Shophouse' },
        { value: 'bietthu', label: 'Biệt thự' },
        { value: 'lienke', label: 'Liền kề' }
    ];
    const huongDatOptions = [
        { value: 'dongnam', label: 'Đông Nam' },
        { value: 'taybac', label: 'Tây Bắc' },
        { value: 'dongbac', label: 'Đông Bắc' },
        { value: 'taynam', label: 'Tây Nam' }
    ];
    const dienTichOptions = [
        { value: 'duoi100', label: 'Dưới 100m²' },
        { value: '100-200', label: '100m² - 200m²' },
        { value: 'tren200', label: 'Trên 200m²' }
    ];
    const khoangGiaOptions = [
        { value: 'duoi10', label: 'Dưới 10 tỷ' },
        { value: '10-20', label: '10 - 20 tỷ' },
        { value: 'tren20', label: 'Trên 20 tỷ' }
    ];

    return (
        <Box sx={{ width: '100%', borderBottom: '1px solid #eaeaea' }}>
            {/* HÀNG 1: TIÊU ĐỀ VÀ BỘ LỌC CƠ BẢN */}
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'stretch', md: 'center' }, gap: 2, p: 3 }}>
                <Typography variant="h6" sx={{ color: '#1a6ebd', fontWeight: 'bold', textTransform: 'uppercase' }}>
                    BẢNG HÀNG
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2, width: { xs: '100%', md: 'auto' } }}>
                    {/* BẮT SỰ KIỆN SELECT SẮP XẾP */}
                    <Select
                        value={currentFilters.sort || 'macdinh'}
                        onChange={(e) => handleBasicFilterChange('sort', e.target.value)}
                        size="small"
                        sx={{ width: { xs: '100%', md: 180 }, bgcolor: 'white', borderRadius: 1, '& .MuiSelect-select': { py: 1, fontSize: '0.85rem' } }}
                    >
                        {sortOptions.map((opt) => (
                            <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                        ))}
                    </Select>

                    {/* BẮT SỰ KIỆN SELECT TRẠNG THÁI */}
                    <Select
                        value={currentFilters.status || 'tatca'}
                        onChange={(e) => handleBasicFilterChange('status', e.target.value)}
                        size="small"
                        sx={{ width: { xs: '100%', md: 150 }, bgcolor: 'white', borderRadius: 1, '& .MuiSelect-select': { py: 1, fontSize: '0.85rem' } }}
                    >
                        {statusOptions.map((opt) => (
                            <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                        ))}
                    </Select>

                    <Button
                        variant="contained"
                        startIcon={<FilterAltOutlinedIcon />}
                        onClick={() => setShowAdvanced(!showAdvanced)}
                        sx={{
                            width: { xs: '100%', md: 'auto' }, textTransform: 'none', borderRadius: 1, boxShadow: 'none',
                            background: 'linear-gradient(to right, #295bc3, #00c6ff)', whiteSpace: 'nowrap',
                            '&:hover': { background: 'linear-gradient(to right, #1b4d9c, #00a5d4)' }
                        }}
                    >
                        Bộ lọc
                    </Button>
                </Box>
            </Box>

            {/* HÀNG 2: BỘ LỌC NÂNG CAO */}
            <Collapse in={showAdvanced}>
                <Box sx={{ p: 3, borderTop: '1px solid #eaeaea', bgcolor: '#ffffff' }}>
                    <Typography variant="subtitle2" sx={{ color: '#1a6ebd', fontWeight: 'bold', mb: 2 }}>
                        BỘ LỌC NÂNG CAO
                    </Typography>

                    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', lg: 'row' }, justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>

                        {/* BẮT SỰ KIỆN CHO TỪNG Ô LỌC NÂNG CAO */}
                        <FilterField
                            label="Mã căn hộ" placeholder="Nhập mã căn hộ" type="text"
                            value={localAdvanced.keyword}
                            onChange={(e) => handleLocalAdvancedChange('keyword', e.target.value)}
                        />
                        <FilterField
                            label="Phân khu" placeholder="Chọn phân khu" type="select" options={phanKhuOptions}
                            value={localAdvanced.phanKhu}
                            onChange={(e) => handleLocalAdvancedChange('phanKhu', e.target.value)}
                        />
                        <FilterField
                            label="Loại căn" placeholder="Chọn loại căn" type="select" options={loaiCanOptions}
                            value={localAdvanced.loaiCan}
                            onChange={(e) => handleLocalAdvancedChange('loaiCan', e.target.value)}
                        />
                        <FilterField
                            label="Hướng đất" placeholder="Chọn hướng đất" type="select" options={huongDatOptions}
                            value={localAdvanced.huongDat}
                            onChange={(e) => handleLocalAdvancedChange('huongDat', e.target.value)}
                        />
                        <FilterField
                            label="Diện tích" placeholder="Chọn diện tích" type="select" options={dienTichOptions}
                            value={localAdvanced.dienTich}
                            onChange={(e) => handleLocalAdvancedChange('dienTich', e.target.value)}
                        />
                        <FilterField
                            label="Khoảng giá" placeholder="Chọn khoảng giá" type="select" options={khoangGiaOptions}
                            value={localAdvanced.khoangGia}
                            onChange={(e) => handleLocalAdvancedChange('khoangGia', e.target.value)}
                        />
                    </Box>

                    <Stack direction={{ xs: 'column', lg: 'row' }} spacing={2} sx={{ mt: 4, width: '100%', justifyContent: "center", alignItems: "center" }}>
                        <Button
                            variant="contained"
                            onClick={handleCloseAdvancedFilter}
                            sx={{
                                width: { xs: '100%', sm: 'auto' }, bgcolor: '#f5f5f5', color: '#333', textTransform: 'none',
                                px: 3, py: { xs: 1.2, sm: 0.8 }, boxShadow: 'none', '&:hover': { bgcolor: '#e0e0e0', boxShadow: 'none' }
                            }}
                        >
                            Đóng
                        </Button>

                        {/* NÚT TÌM KIẾM SẼ GỌI HÀM SUBMIT */}
                        <Button
                            variant="contained"
                            onClick={handleSearchSubmit}
                            sx={{
                                width: { xs: '100%', sm: 'auto' }, background: 'linear-gradient(to right, #295bc3, #00c6ff)',
                                textTransform: 'none', px: 3, py: { xs: 1.2, sm: 0.8 }, boxShadow: 'none',
                                '&:hover': { background: 'linear-gradient(to right, #1b4d9c, #00a5d4)', boxShadow: 'none' }
                            }}
                        >
                            Tìm kiếm
                        </Button>
                    </Stack>
                </Box>
            </Collapse>
        </Box>
    );
}