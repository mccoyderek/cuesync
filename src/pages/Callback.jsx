import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { exchangeCode } from '../utils/spotifyApi';

export default function Callback() {
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    const err = params.get('error');

    if (err) {
      setError(err);
      return;
    }

    if (!code) {
      setError('No authorization code received');
      return;
    }

    exchangeCode(code)
      .then(() => navigate('/dashboard', { replace: true }))
      .catch(e => setError(e.message));
  }, [navigate]);

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-base px-4">
        <div className="text-center">
          <h1 className="font-serif text-4xl text-accent mb-4">CueSync</h1>
          <p className="text-danger mb-4">Authentication failed: {error}</p>
          <a href="/" className="text-accent hover:underline">Try again</a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-base">
      <h1 className="font-serif text-4xl text-accent mb-4">CueSync</h1>
      <div className="flex items-center gap-2 text-text-dim">
        <div className="w-5 h-5 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        Connecting to Spotify...
      </div>
    </div>
  );
}
