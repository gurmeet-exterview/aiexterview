import Setting from "@/components/ui/conversational-setting";
import Sidebar from "@/components/ui/CollSide";
export default function UI(): any {
    return (
        <div className="flex ">
            <Sidebar  />
        <div className="flex flex-col w-full">
            <Setting />
        </div>
        </div>
    );
}
