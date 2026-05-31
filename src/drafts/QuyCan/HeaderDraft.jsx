import { Button, Stack, Typography } from "@mui/material";
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

export default function HeaderDraft({ title = "Vinhomes Ocean Park 3", description = "Theo dõi thông tin chi tiết và bảng giá, mặt bằng, tiến độ và chính sách bán hàng dự án VINHOMES OCEAN PARK 3." }) {
    return (
        <Stack direction={{ xs: 'column', md: 'row' }}
            sx={{
                justifyContent: 'space-between',
                alignItems: 'center',
            }}>
            <Stack drection="column" spacing={1}
                sx={{ textAlign: 'left' }}>
                <Typography
                    sx={{
                        fontWeight: 'bold',
                        fontSize: '1.5rem',
                        color: '#2A52BE'
                    }}>
                    {title}
                </Typography>
                <Typography
                    sx={{
                        color: '#595A60'
                    }}>
                    {description}
                </Typography>
            </Stack>
            <Button
                variant="contained"
                disableElevation
                // color="primary"
                startIcon={<OpenInNewIcon />}

                sx={{
                    textTransform: 'none', // sửa lỗi chữ in hoa mặc định của Button
                    fontWeight: 'normal',
                    boxshadow: 1,
                    background: 'linear-gradient(to right, #2A52BE, #00B4D8)',
                    '&:hover': {
                        background: 'linear-gradient(to right, #1b4d9c, #3ecdf1)'
                    },
                    width: { xs: '100%', md: 'auto' }, // Nút full width trên mobile, auto trên desktop
                }}
            >
                Chia sẻ
            </Button>
        </Stack >
    );
}