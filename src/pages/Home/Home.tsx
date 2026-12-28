import type { MouseEvent } from "react";
import styles from "./Home.module.css";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { startOAuth, type StravaMode } from "../../utils/oauthState";

const stravaAuthorizeUrl =
  "http://www.strava.com/oauth/authorize?client_id=161522&response_type=code&redirect_uri=http://127.0.0.1:5173/auth/callback&approval_prompt=auto&scope=read,activity:read_all";

const handleStravaClick =
  (mode: StravaMode) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    startOAuth("strava", stravaAuthorizeUrl, mode);
  };

export default function Home() {
  return (
    <div className={styles.homeContainer}>
      <h1 className={styles.headline}>Run Tracker</h1>
      <div className={styles.linksContainer}>
        <div className={styles.linkContainer}>
          <a
            className={styles.link}
            href={stravaAuthorizeUrl}
            onClick={handleStravaClick("login")}
          >
            Login
          </a>
          <ChevronRightIcon className={styles.chevron} />
        </div>
        <div className={styles.linkContainer}>
          <a
            className={styles.link}
            href={stravaAuthorizeUrl}
            onClick={handleStravaClick("register")}
          >
            Register
          </a>
          <ChevronRightIcon className={styles.chevron} />
        </div>
      </div>
    </div>
  );
}
