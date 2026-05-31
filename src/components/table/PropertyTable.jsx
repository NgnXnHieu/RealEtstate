import React from 'react';
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Box, Typography
} from '@mui/material';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import WhatshotIcon from '@mui/icons-material/Whatshot'; // Dùng icon lửa cho Hot Deal
import HotDealIcon from '../icons/HotDealIcon';

// 1. MẢNG MOCK DATA: ĐỊNH NGHĨA CÁC CỘT (HEADERS)
const tableHeaders = [
    { id: 'macan', label: 'Mã căn', align: 'left' },
    { id: 'giaban', label: 'Giá bán', align: 'center' },
    { id: 'loaihinh', label: 'Loại hình', align: 'left' },
    { id: 'dtdat', label: 'DT đất', align: 'center' },
    { id: 'dtxd', label: 'DT xây dựng', align: 'center' },
    { id: 'huong', label: 'Hướng', align: 'center' },
    { id: 'phankhu', label: 'Phân khu', align: 'left' },
    { id: 'tinhtrang', label: 'Tình trạng', align: 'center' }
];

export default function PropertyTable({ rowsData = [] }) {
    return (
        // Khung chứa bảng có chức năng cuộn ngang trên màn hình nhỏ
        <TableContainer sx={{ width: '100%', overflowX: 'auto', bgcolor: 'white' }}>
            <Table sx={{ minWidth: 900 }} aria-label="property table">

                {/* PHẦN ĐẦU BẢNG (Dùng mảng tableHeaders) */}
                <TableHead>
                    <TableRow>
                        {tableHeaders.map((header) => (
                            <TableCell
                                key={header.id}
                                align={header.align}
                                sx={{
                                    color: '#1a6ebd',
                                    fontWeight: 'bold',
                                    borderBottom: '2px solid #eaeaea', // Viền dưới đậm hơn một chút để tách biệt header
                                    py: 2,
                                    whiteSpace: 'nowrap'
                                }}
                            >
                                {header.label}
                            </TableCell>
                        ))}
                    </TableRow>
                </TableHead>

                {/* PHẦN THÂN BẢNG (Dùng mảng rowsData) */}
                <TableBody>
                    {rowsData.map((row) => (
                        <TableRow
                            key={row.id}
                            sx={{ '&:hover': { bgcolor: '#f8fafd' }, transition: 'background-color 0.2s' }}
                        >
                            {/* 1. CỘT MÃ CĂN (Chứa Icon Hot, Icon Vị trí và Text Mã căn) */}
                            <TableCell align="left" sx={{ borderBottom: '1px solid #eaeaea', py: 1.5 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>

                                    {/* KHU VỰC THAY THẾ: GỌI ICON HOT DEAL */}
                                    <Box sx={{ width: 28, display: 'flex', justifyContent: 'center' }}>
                                        {row.isHot && (
                                            <HotDealIcon
                                                // Truyền màu đỏ gốc (#FF383C) và chỉnh kích thước tại đây
                                                sx={{ color: '#ff383c', fontSize: 24 }}
                                            />
                                        )}
                                    </Box>

                                    {/* Icon Vị trí */}
                                    <LocationOnOutlinedIcon sx={{ color: '#1a6ebd', fontSize: 20 }} />

                                    {/* Khối Mã căn: Đổi màu theo trạng thái */}
                                    <Box sx={{
                                        bgcolor: row.status === 'Còn hàng' ? '#eef4ff' : '#fff3e0',
                                        color: row.status === 'Còn hàng' ? '#1a6ebd' : '#f57c00',
                                        px: 1.5, py: 0.5, borderRadius: 1.5,
                                        fontWeight: 600, fontSize: '0.85rem'
                                    }}>
                                        {row.code}
                                    </Box>
                                </Box>
                            </TableCell>

                            {/* 2. CÁC CỘT THÔNG TIN CƠ BẢN */}
                            <TableCell align="center" sx={{ borderBottom: '1px solid #eaeaea', color: '#333' }}>{row.price}</TableCell>
                            <TableCell align="left" sx={{ borderBottom: '1px solid #eaeaea', color: '#333' }}>{row.type}</TableCell>
                            <TableCell align="center" sx={{ borderBottom: '1px solid #eaeaea', color: '#333' }}>{row.landArea}</TableCell>
                            <TableCell align="center" sx={{ borderBottom: '1px solid #eaeaea', color: '#333' }}>{row.buildArea}</TableCell>
                            <TableCell align="center" sx={{ borderBottom: '1px solid #eaeaea', color: '#333' }}>{row.direction}</TableCell>
                            <TableCell align="left" sx={{ borderBottom: '1px solid #eaeaea', color: '#333' }}>{row.zone}</TableCell>

                            {/* 3. CỘT TRẠNG THÁI */}
                            <TableCell align="center" sx={{ borderBottom: '1px solid #eaeaea' }}>
                                <Box sx={{
                                    display: 'inline-block',
                                    bgcolor: row.status === 'Còn hàng' ? '#e0f7fa' : '#ffebee',
                                    color: row.status === 'Còn hàng' ? '#00bfa5' : '#f44336',
                                    border: `1px solid ${row.status === 'Còn hàng' ? '#80cbc4' : '#ef9a9a'}`,
                                    px: 2, py: 0.5, borderRadius: 1,
                                    fontSize: '0.85rem', fontWeight: 500
                                }}>
                                    {row.status}
                                </Box>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>

            </Table>
        </TableContainer>
    );
}