import Stack from "@mui/material/Stack";
import { LinearProgress } from "@mui/material";


export default function LinearColor(){
    return(
        <>
        <Stack>
            <LinearProgress color="secondary" />
            <LinearProgress color="success" />
            <LinearProgress color="inherit" />
        </Stack>
        </>
    )
}