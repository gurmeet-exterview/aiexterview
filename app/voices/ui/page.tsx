import VoiceManagement from "@/components/ui/voices-ui";
import Sidebar from "@/components/ui/CollSide";
export default function UI(): any {
    return (
        <div className="flex ">
            <Sidebar  />
        <div className="flex flex-col w-full">
            <VoiceManagement />
        </div>
        </div>
    );
}
