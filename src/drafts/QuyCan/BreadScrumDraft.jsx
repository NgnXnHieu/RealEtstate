import { Stack, Box, Typography, Breadcrumbs } from "@mui/material";
import { Link } from "react-router-dom";
export default function BreadScrumDraft({ previousSite = "Dự án" }) {
    return (
        <Breadcrumbs
            aria-label="breadcrumb"
            sx={{ mt: 2, mb: 4, justifyContent: 'flex-start' }}
            separator={<Typography sx={{ color: '#1976d2' }}>/</Typography>}>
            <Link to="/realEstatePage" style={{ textDecoration: 'none', color: '#1976d2' }}>
                {previousSite}
            </Link>
            <Typography
                sx={{
                    color: '#38393D',
                    fontWeight: 'semi-bold',
                }}>
                Vinhomes Ocean Park 3
            </Typography>
        </Breadcrumbs>
    );
}