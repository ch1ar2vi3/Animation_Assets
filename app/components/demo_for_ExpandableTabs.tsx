import { Bell, Home, HelpCircle, Settings, Shield, Mail, User, FileText, Lock } from "lucide-react";
import { ExpandableTabs } from "../../21st_dev/animation/components/expandable-tabs";

export function ExpandableTabsDemo() {
  const tabs = [
    { title: "Dashboard", icon: Home },
    { title: "Notifications", icon: Bell },
    { type: "separator" as const },
    { title: "Settings", icon: Settings },
    { title: "Support", icon: HelpCircle },
    { title: "Security", icon: Shield },
  ];

  const customTabs = [
    { title: "Profile", icon: User },
    { title: "Messages", icon: Mail },
    { type: "separator" as const },
    { title: "Documents", icon: FileText },
    { title: "Privacy", icon: Lock },
  ];

  return (
    <div className="flex flex-col gap-8 items-center w-full max-w-md">
      <div className="flex flex-col gap-4 items-center w-full">
        <h2 className="text-sm font-medium text-muted-foreground">Default Style</h2>
        <ExpandableTabs tabs={tabs} />
      </div>
      
      <div className="flex flex-col gap-4 items-center w-full">
        <h2 className="text-sm font-medium text-muted-foreground">Custom Color</h2>
        <ExpandableTabs 
          tabs={customTabs} 
          activeColor="text-blue-500"
          className="border-blue-200 dark:border-blue-800" 
        />
      </div>
    </div>
  );
}