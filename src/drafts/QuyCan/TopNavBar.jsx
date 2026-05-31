import { Stack, Box, Button, Typography, Avatar, IconButton } from '@mui/material';
import logo from '../../assests/Logo.png';
import menu from '../../assests/Vector.png';
import CircleIcon from '@mui/icons-material/Circle';
export default function TopNavBarDraft({ titles = ["Giới thiệu", "Dự án"], userQuantity = 100 }) {
    return (
        <Box
            sx={{
                position: 'sticky',
                zIndex: 1100,
                top: 0,
                right: 0,
                py: 2,
                px: 2,
                alignItems: 'center',
                display: 'grid',
                gridTemplateColumns: { xs: '1fr auto ', md: '1fr auto 1fr' },
                backgroundColor: 'white',
            }} >
            <Box
                component="img" // render thành thẻ <img>
                src={logo} // đường dẫn ảnh
                alt="Logo" // văn bản thay thế nếu ảnh không hiển thị
                sx={{
                    width: 30,
                    height: 'auto',
                    justifySelf: 'flex-start'
                }}
            />
            <Stack direction="row" spacing={4}
                sx={{
                    justifySelf: 'center',
                    display: { xs: 'none', md: 'flex' } // Ẩn menu trên thiết bị nhỏ, hiển thị trên thiết bị lớn
                }}>
                {titles.map((title, index) => (
                    <Button
                        key={index}
                        variant="text" sx={{
                            color: '#7C7D84',
                            '&:hover': {
                                color: '#1976d2',
                                backgroundColor: 'transparent'
                            }
                        }}>
                        {title}
                    </Button>
                ))}
            </Stack>
            <Stack direction="row" spacing={1}
                sx={{
                    alignItems: 'center',
                    justifySelf: 'flex-end'
                }}>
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
                <Typography variant="body2" color="#7C7D84">{userQuantity} người đang Online</Typography>
                <Avatar
                    sx={{
                        width: 40,
                        height: 40,
                        background: 'linear-gradient(to right, #1b4d9c, #3ecdf1)',
                        display: { xs: 'none', md: 'flex' } // Ẩn avatar trên thiết bị nhỏ, hiển thị trên thiết bị lớn
                    }} />
                <IconButton
                    sx={{
                        px: 0,
                        mx: 0,
                        display: { xs: 'flex', md: 'none' }, // Hiển thị menu trên thiết bị nhỏ, ẩn trên thiết bị lớn
                    }}
                >
                    <img
                        src={menu}
                        alt="Menu"
                        style={{ width: '20px', height: '20px', display: 'block' }} // Thêm display block cho ảnh
                    />
                </IconButton>
            </Stack>
        </Box >
    );
}