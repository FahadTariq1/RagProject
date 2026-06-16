export default function ChatHeader() {
    return (
      <header className="flex items-center gap-3 px-5 py-3 bg-gray-900 text-white border-b border-gray-700">
  
        {/* green dot */}
        <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
  
        {/* text */}
        <div className="flex flex-col leading-tight">
          <span className="text-lg font-bold tracking-wide">
            HR Assistant
          </span>
          <span className="text-xs text-gray-400">
            Answers from TechCorp policy docs
          </span>
        </div>
  
      </header>
    );
  }