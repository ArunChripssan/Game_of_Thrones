import React from "react";
import {
    Card,
    CardMedia,
    CardContent,
    Typography,
    Box,
} from "@mui/material";
import type { Character } from "../../interface/CharacterInterface";

interface CharacterCardProps extends Character {}

const CharacterCard: React.FC<CharacterCardProps> = ({
    fullName,
    title,
    family,
    imageUrl,
}) => {
    return (
        <Card
            sx={{
                maxWidth: 345,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                boxShadow: 3,
                transition: "transform 0.2s ease-in-out",
                "&:hover": {
                    transform: "scale(1.03)",
                },
            }}
        >
            <CardMedia
                component="img"
                height="250"
                image={imageUrl}
                alt={fullName}
                sx={{ objectFit: "cover" }}
            />
            <CardContent sx={{ flexGrow: 1 }}>
                <Typography gutterBottom variant="h5" component="div" sx={{ mb: 1 }}>
                    {fullName}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    <Box component="span" sx={{ fontWeight: 'bold' }}>Title:</Box> {title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    <Box component="span" sx={{ fontWeight: 'bold' }}>Family:</Box> {family}
                </Typography>
            </CardContent>
        </Card>
    );
};

export default CharacterCard;