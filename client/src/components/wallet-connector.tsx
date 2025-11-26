import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Wallet, LogOut } from "lucide-react";
import { formatAddress } from "@/lib/web3-utils";

const WALLETS = [
  { id: "metamask", name: "MetaMask", icon: "🦊" },
  { id: "walletconnect", name: "WalletConnect", icon: "📱" },
  { id: "coinbase", name: "Coinbase Wallet", icon: "🔵" },
];

const NETWORKS = [
  { id: 1, name: "Ethereum", color: "bg-blue-500" },
  { id: 137, name: "Polygon", color: "bg-purple-500" },
  { id: 42161, name: "Arbitrum", color: "bg-red-500" },
];

export function WalletConnector() {
  const [connected, setConnected] = useState(false);
  const [wallet, setWallet] = useState<string | null>(null);
  const [network, setNetwork] = useState(1);
  const [showDialog, setShowDialog] = useState(false);

  const mockWalletAddress = "0x742d35Cc6634C0532925a3b844Bc91e7b1d3C2b4";

  const handleConnect = (walletId: string) => {
    setWallet(walletId);
    setConnected(true);
    setShowDialog(false);
  };

  const handleDisconnect = () => {
    setConnected(false);
    setWallet(null);
  };

  if (connected && wallet) {
    return (
      <div className="flex items-center gap-2">
        <Badge variant="secondary" className="gap-1 font-mono text-xs">
          <span className={`w-2 h-2 rounded-full ${NETWORKS.find(n => n.id === network)?.color}`}></span>
          {NETWORKS.find(n => n.id === network)?.name}
        </Badge>
        <Button
          variant="outline"
          size="sm"
          className="gap-2 font-mono text-xs"
          data-testid="button-wallet-connected"
        >
          <Wallet className="w-4 h-4" />
          {formatAddress(mockWalletAddress)}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleDisconnect}
          data-testid="button-wallet-disconnect"
        >
          <LogOut className="w-4 h-4" />
        </Button>
      </div>
    );
  }

  return (
    <>
      <Button
        onClick={() => setShowDialog(true)}
        className="gap-2"
        data-testid="button-connect-wallet"
      >
        <Wallet className="w-4 h-4" />
        Connect Wallet
      </Button>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-md" data-testid="dialog-wallet-connect">
          <DialogHeader>
            <DialogTitle>Connect Wallet</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Select Network</label>
              <div className="grid grid-cols-3 gap-2">
                {NETWORKS.map(net => (
                  <button
                    key={net.id}
                    onClick={() => setNetwork(net.id)}
                    className={`p-2 rounded-lg border transition ${
                      network === net.id
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    }`}
                    data-testid={`button-network-${net.name.toLowerCase()}`}
                  >
                    <div className="text-xs font-medium">{net.name}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Select Wallet</label>
              <div className="space-y-2">
                {WALLETS.map(w => (
                  <button
                    key={w.id}
                    onClick={() => handleConnect(w.id)}
                    className="w-full p-3 border border-border rounded-lg hover-elevate active-elevate-2 transition flex items-center gap-3"
                    data-testid={`button-connect-${w.id}`}
                  >
                    <span className="text-xl">{w.icon}</span>
                    <span className="font-medium">{w.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
