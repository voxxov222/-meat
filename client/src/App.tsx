
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import Dashboard from "@/pages/dashboard";
import TokenManager from "@/pages/token";
import NFTGallery from "@/pages/nfts";
import LiquidityPools from "@/pages/liquidity";
import MemeWrapper from "@/pages/wrapper";
import CrossChainBridge from "@/pages/bridge";
import FarmingDashboard from "@/pages/farming";
import AdminPanel from "@/pages/admin";
import Documentation from "@/pages/docs";
import NotFound from "@/pages/not-found";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/sidebar";
import { WalletConnector } from "@/components/wallet-connector";
import { WagmiProvider } from 'wagmi';
import { RainbowKitProvider } from '@rainbow-me/rainbowkit';
import { config } from './lib/wagmi-config';
import '@rainbow-me/rainbowkit/styles.css';

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/token" component={TokenManager} />
      <Route path="/nfts" component={NFTGallery} />
      <Route path="/liquidity" component={LiquidityPools} />
      <Route path="/wrapper" component={MemeWrapper} />
      <Route path="/bridge" component={CrossChainBridge} />
      <Route path="/farming" component={FarmingDashboard} />
      <Route path="/admin" component={AdminPanel} />
      <Route path="/docs" component={Documentation} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  const style = {
    "--sidebar-width": "16rem",
  };

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>
          <TooltipProvider>
            <SidebarProvider style={style as React.CSSProperties}>
              <div className="flex h-screen w-full">
                <AppSidebar />
                <div className="flex flex-col flex-1">
                  <header className="flex items-center justify-between px-6 py-4 border-b border-border bg-background h-16">
                    <SidebarTrigger data-testid="button-sidebar-toggle" />
                    <WalletConnector />
                  </header>
                  <main className="flex-1 overflow-hidden">
                    <Router />
                  </main>
                </div>
              </div>
            </SidebarProvider>
            <Toaster />
          </TooltipProvider>
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
