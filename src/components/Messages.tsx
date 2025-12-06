import { IoMdArrowBack } from 'react-icons/io';
import { useGameState } from '../hooks/useGameState';
import { Button } from './Button';
import { WalledFrame } from './WalledFrame';

export function Messages({ onClose }: { onClose?: () => void }) {
  const { messages } = useGameState();

  return (
    <WalledFrame className="p-4 h-103">
      <div className="flex items-center gap-2 mb-4">
        <div className="">
          <Button type="button" size="sm" onClick={onClose}>
            <IoMdArrowBack className="size-4" />
          </Button>
        </div>
        <h2 className="flex-1 text-xl text-center">Messages</h2>
        <div className="w-8">{/* spacer */}</div>
      </div>
      <div className="text-left h-96 overflow-auto">
        <ol className="list-decimal ml-8 mt-4" reversed>
          {messages.map((msg, idx) => (
            <li
              key={`message-${idx}`}
              className="text-sm text-stone-500 dark:text-stone-400 pl-2 mb-px"
            >
              {msg}
            </li>
          ))}
        </ol>
      </div>
    </WalledFrame>
  );
}
