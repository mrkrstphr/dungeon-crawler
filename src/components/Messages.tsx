export function Messages({
  messages,
  onClose,
}: {
  messages: string[];
  open: boolean;
  onClose?: () => void;
}) {
  return (
    <div className="bg-stone-800/90 absolute inset-0 flex items-center justify-center p-4">
      <div className="flex flex-col text-left bg-black p-4 rounded-sm w-full md:w-3/4 lg:w-1/2 xl:w-1/3 -mt-32 max-h-4/5">
        <div className="">Messages</div>
        <div className="scroll-auto overflow-auto">
          <ol className="list-decimal ml-10 mt-4" reversed>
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

        <div className="text-center">
          <button
            onClick={onClose}
            className="mt-4 px-3 py-1.5 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
