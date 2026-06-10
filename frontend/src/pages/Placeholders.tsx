interface PlaceholderPageProps {
  title: string;
}

const PlaceholderPage = ({ title }: PlaceholderPageProps) => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
    <div className="w-16 h-16 bg-surface border border-border rounded-full flex items-center justify-center text-primary">
      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
    </div>
    <h1 className="text-2xl font-bold text-white">{title}</h1>
    <p className="text-muted max-w-md">
      This module is currently being provisioned. NexusAI is setting up the control plane for {title.toLowerCase()}.
    </p>
  </div>
);

export const Organizations = () => <PlaceholderPage title="Organization Management" />;
export const Settings = () => <PlaceholderPage title="System Settings" />;
export const Governance = () => <PlaceholderPage title="AI Governance" />;
export const CostAnalytics = () => <PlaceholderPage title="Cost Analytics" />;
