import ConversationDashboard from "@/components/ui/conversational-header";

export default function UI(): any {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Header with breadcrumb + tabs */}
            <ConversationDashboard />
        </div>
    );
}
