import { omit } from 'ramda';
import { useGameState } from '../hooks/useGameState';

export function Debug() {
  const gameState = useGameState();

  const url = new URL(window.location.href);
  const debugMode = url.searchParams.get('debug') !== null;

  if (!debugMode) return null;

  return (
    <div className="mt-6 p-3  mx-auto my-8 border border-stone-400 dark:border-stone-700 rounded bg-stone-100 dark:bg-stone-900 text-left text-sm max-w-2/3">
      <div className="flex items-center gap-2">
        <h2 className="flex-1 text-lg mb-2">Debug Info</h2>
      </div>
      <pre>
        {JSON.stringify(
          omit(['map', 'messages', 'positions'], gameState),
          null,
          2,
        )}
      </pre>
    </div>
  );
}
