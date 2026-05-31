import { Container } from "@mui/material";
import BreadScrumDraft from "./BreadScrumDraft";
import TopNavBarDraft from "./TopNavBar";
import HeaderDraft from "./HeaderDraft";
import SlideShow from "./SlideShow";

export default function ApartmentInventory() {
    return (
        <Container sx={{
            backgroundColor: '#f0f0f0', textAlign: 'center', minHeight: '100vh', minWidth: '100vw'
        }} >
            < BreadScrumDraft />
            <HeaderDraft />
            <SlideShow />
        </Container>
    );
}