import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { authorizeSpotifyUser } from "../../../../apis/auth";
import { LoadingSpinner } from "../../../../components/LoadingSpinner";
import { ErrorMessage } from "../../../../components/ErrorMessage";
import { consumeOAuthState } from "../../../../utils/oauthState";

export default function SpotifyCallback() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const exchangedRef = useRef(false);
  const code = searchParams.get("code");
  const state = searchParams.get("state");

  const handleUserAuth = useCallback(
    async (code: string) => {
      setLoading(true);
      const successfullyAuthorized = await authorizeSpotifyUser(code);
      if (successfullyAuthorized) {
        setLoading(false);
        navigate("/athlete");
        return;
      }

      setLoading(false);
      setIsError(true);
    },
    [navigate],
  );

  useEffect(() => {
    if (!code || exchangedRef.current) {
      return;
    }
    exchangedRef.current = true;

    if (!consumeOAuthState("spotify", state)) {
      console.error("Auth error: OAuth state missing or mismatched");
      setIsError(true);
      return;
    }

    void handleUserAuth(code);
  }, [code, state, handleUserAuth]);

  if (isError) {
    return <ErrorMessage />;
  }
  if (loading) {
    return <LoadingSpinner />;
  }
  return <div>Token received see ya later</div>;
}
