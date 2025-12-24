import { ButtonGroup, Button } from "@mui/material";
import { useState } from "react";


function GroupButtons() {
    const [isCheckedIn, setIsCheckedIn] = useState(true)

    return(
        <>
        <ButtonGroup style={{ display: 'flex', alignItems: 'center' }}>
            <Button
                style={{ color: isCheckedIn ? '#3D3D3D' : 'white', borderColor: 'rgb(28, 77, 107)' }}
                disabled={isCheckedIn}
              >
                Check In
              </Button>
              <Button
                style={{ color: !isCheckedIn ? '#3D3D3D' : 'white', borderColor: 'rgb(28, 77, 107)' }}
                disabled={!isCheckedIn}
              >
                Check Out
              </Button>
        </ButtonGroup>
        </>
    )
}
export default GroupButtons;