import type { SvgIconComponent } from "@mui/icons-material";
import PersonIcon from "@mui/icons-material/Person";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import StarIcon from "@mui/icons-material/Star";
import NotificationsIcon from "@mui/icons-material/Notifications";
import FavoriteIcon from "@mui/icons-material/Favorite";
import LockIcon from "@mui/icons-material/Lock";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import HomeIcon from "@mui/icons-material/Home";
import SearchIcon from "@mui/icons-material/Search";
import SettingsIcon from "@mui/icons-material/Settings";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import InfoIcon from "@mui/icons-material/Info";
import WarningIcon from "@mui/icons-material/Warning";
import ErrorIcon from "@mui/icons-material/Error";
import HelpIcon from "@mui/icons-material/Help";
import DownloadIcon from "@mui/icons-material/Download";
import UploadIcon from "@mui/icons-material/Upload";
import LogoutIcon from "@mui/icons-material/Logout";

import CheckIcon from "@mui/icons-material/Check";
export const MUI_ICON_MAP: Record<string, SvgIconComponent> = {
  Person: PersonIcon,
  Check: CheckIcon,
  CheckCircle: CheckCircleIcon,
  Cancel: CancelIcon,
  Star: StarIcon,
  Notifications: NotificationsIcon,
  Favorite: FavoriteIcon,
  Lock: LockIcon,
  LockOpen: LockOpenIcon,
  Home: HomeIcon,
  Search: SearchIcon,
  Settings: SettingsIcon,
  Edit: EditIcon,
  Delete: DeleteIcon,
  Add: AddIcon,
  Remove: RemoveIcon,
  ArrowBack: ArrowBackIcon,
  ArrowForward: ArrowForwardIcon,
  Visibility: VisibilityIcon,
  VisibilityOff: VisibilityOffIcon,
  Email: EmailIcon,
  Phone: PhoneIcon,
  Info: InfoIcon,
  Warning: WarningIcon,
  Error: ErrorIcon,
  Help: HelpIcon,
  Download: DownloadIcon,
  Upload: UploadIcon,
  Logout: LogoutIcon,
};
export type MuiIconName = keyof typeof MUI_ICON_MAP;
