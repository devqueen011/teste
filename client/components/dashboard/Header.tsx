import { Search, MessageSquare, Bell, User } from "lucide-react";

export function Header() {
  return (
    <div className="h-[66px] border-b border-[#CED8E5]/60 bg-white px-6 flex items-center justify-between mt-[13px]">
      {/* Search Bar */}
      <div className="flex items-center gap-4 flex-1 pb-[21px]">
        <div className="flex items-center gap-3 bg-[#F5F6F8] border border-[#EBEDF2] rounded-md px-4 py-2 w-[351px] mt-[5px]">
          <Search className="w-5 h-5 text-[#495D72]" />
          <input
            type="text"
            placeholder="Pesquisar"
            className="bg-transparent text-[#495D72] text-[12px] flex-1 outline-none placeholder:text-[#495D72]"
          />
        </div>
      </div>

      {/* Right Side - Notifications and Profile */}
      <div className="flex items-center gap-6">
        {/* Messages */}
        <div className="relative">
          <MessageSquare className="w-6 h-6 text-[#0C1E33]" />
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#EB5757] rounded-full"></div>
        </div>

        {/* Notifications */}
        <div className="relative">
          <Bell className="w-6 h-6 text-[#0C1E33]" />
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#EB5757] rounded-full"></div>
        </div>

        {/* Profile */}
        <div className="w-8 h-8 bg-[#D9D9D9] rounded-full flex items-center justify-center">
          <User className="w-4 h-4 text-gray-600" />
        </div>
      </div>
    </div>
  );
}
