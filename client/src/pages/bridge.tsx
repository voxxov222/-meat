import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { getMockCrossChainBridges, getChainName } from "@/lib/web3-utils";
import { ArrowRightLeft, CheckCircle2, Clock, AlertCircle, Plus } from "lucide-react";
import { useState } from "react";

const SUPPORTED_CHAINS = [
  { id: 14, name: "Flare", logo: "🟠" },
  { id: 114, name: "Flare Testnet", logo: "🟡" },
  { id: 1, name: "Ethereum", logo: "🔷" },
  { id: 137, name: "Polygon", logo: "🟣" },
  { id: 42161, name: "Arbitrum", logo: "🔴" },
  { id: 10, name: "Optimism", logo: "🔴" },
];

export default function CrossChainBridge() {
  const bridges = getMockCrossChainBridges();
  const [sourceChain, setSourceChain] = useState(14);
  const [destChain, setDestChain] = useState(1);
  const [amount, setAmount] = useState("");

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case "relaying":
        return <Clock className="w-5 h-5 text-amber-500 animate-spin" />;
      default:
        return <AlertCircle className="w-5 h-5 text-red-500" />;
    }
  };

  return (
    <div className="flex-1 overflow-auto p-6 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">Cross-Chain Bridge</h1>
          <p className="text-muted-foreground mt-2">Bridge MEAT tokens across multiple chains (LayerZero & Axelar)</p>
        </div>

        {/* Bridge Form */}
        <Card>
          <CardHeader>
            <CardTitle>Bridge Tokens</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium block mb-2">From Chain</label>
                <select
                  value={sourceChain}
                  onChange={(e) => setSourceChain(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background"
                  data-testid="select-source-chain"
                >
                  {SUPPORTED_CHAINS.map((chain) => (
                    <option key={chain.id} value={chain.id}>
                      {chain.logo} {chain.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium block mb-2">To Chain</label>
                <select
                  value={destChain}
                  onChange={(e) => setDestChain(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background"
                  data-testid="select-dest-chain"
                >
                  {SUPPORTED_CHAINS.filter((c) => c.id !== sourceChain).map((chain) => (
                    <option key={chain.id} value={chain.id}>
                      {chain.logo} {chain.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-center">
              <Button variant="outline" size="icon" data-testid="button-swap-chains">
                <ArrowRightLeft className="w-4 h-4" />
              </Button>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Amount to Bridge</label>
              <Input
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                data-testid="input-bridge-amount"
              />
            </div>

            <div className="bg-muted p-3 rounded-lg text-sm space-y-1">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Bridge Fee:</span>
                <span className="font-semibold">0.1%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Est. Time:</span>
                <span className="font-semibold">~5-15 minutes</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Adapter:</span>
                <span className="font-semibold">LayerZero</span>
              </div>
            </div>

            <Button className="w-full" disabled={!amount} data-testid="button-bridge-submit">
              <ArrowRightLeft className="w-4 h-4 mr-2" />
              Bridge Tokens
            </Button>
          </CardContent>
        </Card>

        {/* Active Bridges */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Recent Transfers</h2>
          {bridges.map((bridge) => (
            <Card key={bridge.id}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-mono text-sm font-semibold">{bridge.amount}</span>
                      <ArrowRightLeft className="w-4 h-4 text-muted-foreground" />
                      <span className="font-semibold">{getChainName(bridge.destChain)}</span>
                      <Badge variant="outline" className="ml-auto">
                        {bridge.status.charAt(0).toUpperCase() + bridge.status.slice(1)}
                      </Badge>
                    </div>
                    <div className="text-xs text-muted-foreground space-y-1">
                      <div>From: {getChainName(bridge.sourceChain)} → To: {getChainName(bridge.destChain)}</div>
                      <div className="font-mono">{bridge.txHash.substring(0, 20)}...</div>
                      <div>{new Date(bridge.timestamp).toLocaleString()}</div>
                    </div>
                  </div>
                  <div>{getStatusIcon(bridge.status)}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Supported Adapters */}
        <Card>
          <CardHeader>
            <CardTitle>Supported Bridge Adapters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { name: "LayerZero", desc: "Ultra-light protocol for omnichain messaging", status: "Active" },
              { name: "Axelar", desc: "General-purpose protocol for cross-chain communication", status: "Active" },
            ].map((adapter) => (
              <div key={adapter.name} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <div className="font-semibold">{adapter.name}</div>
                  <div className="text-sm text-muted-foreground">{adapter.desc}</div>
                </div>
                <Badge variant="default">{adapter.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
