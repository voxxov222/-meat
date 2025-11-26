import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle, Lock, Users, Pause } from "lucide-react";
import { useState } from "react";

export default function AdminPanel() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="flex-1 overflow-auto p-6 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">Admin Panel</h1>
          <p className="text-muted-foreground mt-2">Manage MEAT token and contract settings</p>
        </div>

        {/* Access Control */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Role-Based Access Control
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { role: "DEFAULT_ADMIN", desc: "Full contract control", hasAccess: true },
              { role: "MINTER_ROLE", desc: "Can mint new tokens and NFTs", hasAccess: true },
              { role: "TAX_MANAGER", desc: "Manage tax rates and collection", hasAccess: false },
              { role: "PAUSER", desc: "Can pause/unpause transfers", hasAccess: true },
            ].map((role) => (
              <div key={role.role} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <div className="font-semibold text-sm">{role.role}</div>
                  <div className="text-sm text-muted-foreground">{role.desc}</div>
                </div>
                <Badge variant={role.hasAccess ? "default" : "outline"}>
                  {role.hasAccess ? "Assigned" : "Not Assigned"}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Emergency Controls */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="w-5 h-5" />
              Emergency Controls
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <AlertDescription>
                Pausing disables all token transfers and NFT minting. Use only in emergency.
              </AlertDescription>
            </Alert>

            <Button
              onClick={() => setPaused(!paused)}
              variant={paused ? "default" : "destructive"}
              className="w-full gap-2"
              data-testid="button-toggle-pause"
            >
              <Pause className="w-4 h-4" />
              {paused ? "Resume Contracts" : "Pause Contracts"}
            </Button>

            <div className="text-sm">
              <span className="text-muted-foreground">Status: </span>
              <Badge variant={paused ? "destructive" : "default"}>
                {paused ? "PAUSED" : "ACTIVE"}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Minting Controls */}
        <Card>
          <CardHeader>
            <CardTitle>Mint Tokens</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Recipient Address</label>
              <Input placeholder="0x..." data-testid="input-mint-recipient" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Amount (in MEAT)</label>
              <Input type="number" placeholder="Enter amount" data-testid="input-mint-amount" />
            </div>
            <Button className="w-full" data-testid="button-mint-tokens">
              Mint Tokens
            </Button>
          </CardContent>
        </Card>

        {/* Tax Configuration */}
        <Card>
          <CardHeader>
            <CardTitle>Tax Configuration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Tax Rate (%)</label>
              <Input type="number" placeholder="2" defaultValue="2" disabled data-testid="input-tax-rate" />
              <p className="text-xs text-muted-foreground">Current rate: 2%</p>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Auto-Liquidity Threshold (MEAT)</label>
              <Input type="number" placeholder="50000" data-testid="input-liquidity-threshold" />
            </div>
            <Button className="w-full" data-testid="button-update-tax">
              Update Settings
            </Button>
          </CardContent>
        </Card>

        {/* Upgrade Proxy */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="w-5 h-5" />
              Contract Upgrade (UUPS Proxy)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <AlertDescription>
                Only the proxy admin can upgrade the contract implementation. Current proxy pattern: UUPS (Upgradeable Proxy Pattern)
              </AlertDescription>
            </Alert>
            <div className="space-y-2">
              <label className="text-sm font-medium">New Implementation Address</label>
              <Input placeholder="0x..." data-testid="input-impl-address" />
            </div>
            <Button className="w-full" variant="outline" data-testid="button-upgrade-proxy">
              Propose Upgrade
            </Button>
          </CardContent>
        </Card>

        {/* Audit Checklist */}
        <Card>
          <CardHeader>
            <CardTitle>Security Audit Checklist</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { item: "Reentrancy guards enabled", status: true },
              { item: "Access control properly configured", status: true },
              { item: "Tax mechanism gas optimized", status: true },
              { item: "NFT minting limits enforced (21K cap)", status: true },
              { item: "Liquidity lock mechanism tested", status: true },
              { item: "Cross-chain bridge contracts verified", status: false },
              { item: "Formal security audit completed", status: false },
            ].map((check, idx) => (
              <div key={idx} className="flex items-center gap-3 p-2">
                <input type="checkbox" checked={check.status} disabled className="rounded" />
                <span className="text-sm">{check.item}</span>
                {check.status && <Badge variant="outline" className="ml-auto">✓</Badge>}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
