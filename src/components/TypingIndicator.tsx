function TypingIndicator() {
  return (
    <div className="flex w-full flex-col items-start gap-2">
      <div
        role="status"
        aria-busy="true"
        className="flex max-w-[85%] items-center gap-2 rounded-2xl rounded-bl-md bg-neutral-800 px-4 py-2.5 ring-1 ring-inset ring-white/5 sm:max-w-[75%]"
      >
        <span className="animate-pulse text-sm text-neutral-300">Bot is typing...</span>
        <span className="flex items-center gap-1" aria-hidden="true">
          <span className="size-1.5 animate-pulse rounded-full bg-teal-400" />
          <span className="size-1.5 animate-pulse rounded-full bg-teal-400 [animation-delay:200ms]" />
          <span className="size-1.5 animate-pulse rounded-full bg-teal-400 [animation-delay:400ms]" />
        </span>
      </div>

      <div
        aria-hidden="true"
        className="w-[85%] space-y-2 rounded-2xl rounded-bl-md bg-neutral-800/50 p-4 sm:w-[70%]"
      >
        <div className="h-3 w-full animate-pulse rounded-full bg-neutral-700" />
        <div className="h-3 w-11/12 animate-pulse rounded-full bg-neutral-700 [animation-delay:150ms]" />
        <div className="h-3 w-3/5 animate-pulse rounded-full bg-neutral-700 [animation-delay:300ms]" />
      </div>
    </div>
  )
}

export default TypingIndicator
