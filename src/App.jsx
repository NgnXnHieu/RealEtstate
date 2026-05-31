import React from 'react';
import { CssBaseline, Box, Typography, Button } from '@mui/material';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import RealEstatePage from './Page/RealEstatePage';
import QuyCan from './Page/QuyCan';
import RealEstatePageDraft from './drafts/QuyCan/RealEstatePage';

// Một component nhỏ làm Trang Chủ tạm thời
function HomePage() {
  return (
    <Box sx={{ p: 4, textAlign: 'center', mt: 5 }}>
      <Typography variant="h4" gutterBottom>Trang Chủ</Typography>
      {/* Component Link của react-router-dom giúp chuyển trang không bị tải lại (reload) trình duyệt */}
      <Button component={Link} to="/realEstatePage" variant="contained">
        Đi tới trang Bất Động Sản
      </Button>
    </Box>
  );
}

function App() {
  return (
    // BrowserRouter: Bọc ngoài cùng để bật tính năng theo dõi URL
    <BrowserRouter>
      <CssBaseline />

      {/* Routes: Nơi khai báo danh sách các tuyến đường */}
      <Routes>
        {/* Route 1: Nếu URL là "/" -> Hiện trang chủ */}

        {/* Route 2: Nếu URL là "/realEstatePage" -> Hiện trang Bất động sản */}
        <Route path="/realEstatePage" element={<RealEstatePage />}>
          <Route path="vinhomesOceanPark3" element={<QuyCan />} />
        </Route>

        <Route path="/drafts" element={<RealEstatePageDraft />}>

        </Route>
      </Routes >


    </BrowserRouter>
  );
}

export default App;