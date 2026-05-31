import { Stack } from "@mui/material";
import TopNavBarDraft from "./TopNavBar";
import BreadScrumDraft from "./BreadScrumDraft";
import ApartmentInventory from "./ApartmentInventory";

export default function RealEstatePageDraft() {
    return (
        <Stack sx={{ backgroundColor: '#f0f0f0', textAlign: 'center', minHeight: '100vh' }} >
            <TopNavBarDraft />
            <ApartmentInventory />
        </Stack>
    );
}