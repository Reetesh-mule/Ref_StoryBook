import { Box, Typography } from "@mui/material";
import dayjs from "dayjs";
import { useTranslation } from "react-i18next";
import CakeImage from "../../atoms/CakeImage/CakeImage";
import cake from "../../../assets/cake.png";
interface BirthdayCardProps {
    name: string;
    dob: string;
}

export default function BirthdayCard({ name, dob }: BirthdayCardProps) {
    const { t } = useTranslation("Dashboard");
    const formattedDob = dayjs(dob).format("MMMM D");

    return (
        <Box
            sx={{
                padding: "1rem",
                height: "fit-content",
                display: "flex",
                flexDirection: "column",
                margin: "1rem",
                border: "1px solid #000000DE",
                borderRadius: "1.25rem",
                color: "#000000DE",
                textAlign: "center",
                position: "relative",
                overflow: "hidden",
                fontFamily: `'Sofia-Pro', 'Campton', Helvetica, Arial, sans-serif`,
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flexWrap: "wrap",
                }}
            >
                <CakeImage src={cake} />
                <Typography
                    component="span"
                    sx={{
                        fontSize: "1.25rem",
                        fontWeight: "bold",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        mx: "0.3125rem",
                    }}
                    title={name}
                >
                    {name}
                </Typography>
                <CakeImage src={cake} />
            </Box>
            <Typography
                component="p"
                sx={{
                    fontSize: "16px",
                    margin: "0 0 8px 0",
                }}
            >
                {formattedDob}
            </Typography>
            <Typography
                component="p"
                sx={{
                    fontSize: "16px",
                    color: "#000000DE",
                    margin: "0 0 16px 0",
                }}
            >
                {t(
                    "Wishing you a day filled with love, laughter, and all your favorite things!"
                )}
            </Typography>
        </Box>
    );
}

