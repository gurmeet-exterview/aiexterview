import Sub from "@/components/ui/subscription";
import Sidebar from "@/components/ui/CollSide";
export default function UI(): any {
    return (
        <div className="flex ">
            <Sidebar  />
        <div className="flex flex-col w-full">
            <Sub />
        </div>
        </div>
    );
}
