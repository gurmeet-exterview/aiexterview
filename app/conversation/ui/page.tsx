import ConversationDashboard from "@/components/ui/conversational-header";
import Sidebar from "@/components/ui/CollSide";

export default function UI(): any {
    return (
        <div className="flex ">
            <Sidebar  />
        <div className="flex flex-col w-full">
            {/* Header with breadcrumb + tabs */}
            <ConversationDashboard />
        </div>
        </div>
    );
}
