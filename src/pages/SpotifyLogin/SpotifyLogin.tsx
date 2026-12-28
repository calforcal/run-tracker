import type { MouseEvent } from "react";
import { startOAuth } from "../../utils/oauthState";

// The `state` parameter is added at click time by startOAuth.
const spotifyAuthorizeUrl =
  "https://accounts.spotify.com/authorize?response_type=code&client_id=20669477d15d4884a5f400516c7114d4&scope=user-read-private user-read-email user-read-recently-played&redirect_uri=http://127.0.0.1:5173/auth/callback/spotify";

export default function SpotifyLogin() {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    startOAuth("spotify", spotifyAuthorizeUrl);
  };

  return (
    <a href={spotifyAuthorizeUrl} onClick={handleClick}>
      Authorize Spotify
    </a>
  );
}
