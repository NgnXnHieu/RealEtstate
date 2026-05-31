import React, { useState } from 'react';
import {
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    Checkbox,
    FormControlLabel,
    Link,
    InputAdornment,
    IconButton
} from '@mui/material';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';

// Nhận hàm onLoginSuccess từ component cha truyền vào
export default function LoginForm({ onLoginSuccess }) {
    // State bật/tắt hiển thị mật khẩu
    const [showPassword, setShowPassword] = useState(false);

    // State lưu trữ dữ liệu nhập
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleClickShowPassword = () => setShowPassword((show) => !show);

    // Xử lý khi bấm nút Đăng nhập
    const handleLoginClick = () => {
        // Dữ liệu tài khoản Mock
        const mockEmail = 'admin';
        const mockPassword = '123456';

        if (email === mockEmail && password === mockPassword) {
            // Đúng tài khoản -> Kích hoạt hàm của component cha
            onLoginSuccess();
        } else {
            // Sai tài khoản -> Báo lỗi
            alert('Tài khoản hoặc mật khẩu không chính xác! (Gợi ý: admin / 123456)');
        }
    };

    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center', // Thuộc tính này đảm bảo Form luôn được căn giữa màn hình
                p: 2
            }}
        >
            <Paper
                elevation={0}
                sx={{
                    // THAY ĐỔI TẠI ĐÂY: Responsive width theo đúng yêu cầu
                    width: { xs: '100%', md: '450px' },

                    p: { xs: 3, sm: 5 },
                    borderRadius: 4,
                    boxShadow: '0px 10px 40px rgba(0, 0, 0, 0.08)',
                    textAlign: 'center'
                }}
            >
                <Typography variant="h5" component="h1" sx={{ color: '#2156a5', fontWeight: 700, mb: 1 }}>
                    ĐĂNG NHẬP
                </Typography>
                <Typography variant="body2" sx={{ color: '#6c757d', mb: 4, fontSize: '0.95rem' }}>
                    Vui lòng đăng nhập để xem nội dung
                </Typography>

                <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                    <TextField
                        fullWidth
                        placeholder="Email/ Số điện thoại"
                        variant="outlined"
                        value={email} // Gắn state
                        onChange={(e) => setEmail(e.target.value)} // Lấy dữ liệu
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: '8px', backgroundColor: '#fff' } }}
                    />

                    <TextField
                        fullWidth
                        placeholder="Mật khẩu"
                        type={showPassword ? 'text' : 'password'}
                        variant="outlined"
                        value={password} // Gắn state
                        onChange={(e) => setPassword(e.target.value)} // Lấy dữ liệu
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}
                        inputprops={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton onClick={handleClickShowPassword} edge="end" sx={{ color: '#6c757d' }}>
                                        {showPassword ? <VisibilityOutlinedIcon /> : <VisibilityOffOutlinedIcon />}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                    />

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: -0.5 }}>
                        <FormControlLabel
                            control={<Checkbox size="small" sx={{ color: '#adb5bd', '&.Mui-checked': { color: '#2156a5' } }} />}
                            label={<Typography sx={{ fontSize: '0.9rem', color: '#495057' }}>Đăng nhập tự động</Typography>}
                        />
                        <Link href="#" underline="none" sx={{ fontSize: '0.9rem', color: '#2156a5', fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}>
                            Quên mật khẩu?
                        </Link>
                    </Box>

                    <Button
                        fullWidth
                        variant="contained"
                        disableElevation
                        onClick={handleLoginClick} // Gắn sự kiện click
                        sx={{
                            mt: 1, py: 1.5, borderRadius: '8px', textTransform: 'none', fontSize: '1rem', fontWeight: 600,
                            background: 'linear-gradient(90deg, #286bc4 0%, #00b4db 100%)',
                            '&:hover': { background: 'linear-gradient(90deg, #2056a0 0%, #009cbc 100%)' }
                        }}
                    >
                        Đăng nhập
                    </Button>
                </Box>

                <Typography sx={{ mt: 4, fontSize: '0.95rem', color: '#495057' }}>
                    Bạn chưa có tài khoản?{' '}
                    <Link href="#" underline="none" sx={{ color: '#2156a5', fontWeight: 700, '&:hover': { textDecoration: 'underline' } }}>
                        Đăng ký ngay
                    </Link>
                </Typography>
            </Paper>
        </Box>
    );
}