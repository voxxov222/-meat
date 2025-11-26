import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { getMockMeatBalance, formatTokenAmount } from "@/lib/web3-utils";
import { Flame, Send } from "lucide-react";
import { useState } from "react";

export default function TokenManager() {
  const meatData = getMockMeatBalance();
  const [burnAmount, setBurnAmount] = useState("");
  const [transferAmount, setTransferAmount] = useState("");

  const handleBurn = () => {
    if (burnAmount) {
      alert(`Burn ${burnAmount} MEAT`);
      setBurnAmount("");
    }
  };

  const handleTransfer = () => {
    if (transferAmount) {
      alert(`Transfer ${transferAmount} MEAT`);
      setTransferAmount("");
    }
  };

  return (
    <div className="flex-1 overflow-auto p-6 md:p-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">Token Manager</h1>
          <p className="text-muted-foreground mt-2">Manage your $MEAT tokens</p>
        </div>

        {/* Token Info */}
        <Card>
          <CardHeader>
            <CardTitle>Token Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <div className="text-sm text-muted-foreground">Token Name</div>
                <div className="font-semibold text-lg">Meme Eater</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Symbol</div>
                <div className="font-semibold text-lg">{meatData.symbol}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Decimals</div>
                <div className="font-semibold text-lg">{meatData.decimals}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Total Supply</div>
                <div className="font-semibold font-mono">{formatTokenAmount(meatData.totalSupply, 18, 0)}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Your Balance</div>
                <div className="font-semibold font-mono text-green-600">{formatTokenAmount(meatData.balance, 18, 2)}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">USD Value</div>
                <div className="font-semibold text-lg">${(parseFloat(meatData.balance) / 1e18 * 0.15).toFixed(2)}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Burn Tokens */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-red-500" />
                Burn Tokens
              </CardTitle>
              <Badge variant="destructive">Irreversible</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">Permanently remove tokens from circulation</p>
            <div className="space-y-2">
              <label className="text-sm font-medium">Amount to Burn</label>
              <div className="flex gap-2">
                <Input
                  type="number"
                  placeholder="Enter amount"
                  value={burnAmount}
                  onChange={(e) => setBurnAmount(e.target.value)}
                  data-testid="input-burn-amount"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setBurnAmount(formatTokenAmount(meatData.balance, 18, 2))}
                  data-testid="button-burn-max"
                >
                  Max
                </Button>
              </div>
            </div>
            <Button
              variant="destructive"
              className="w-full"
              onClick={handleBurn}
              disabled={!burnAmount}
              data-testid="button-burn-submit"
            >
              <Flame className="w-4 h-4 mr-2" />
              Burn MEAT
            </Button>
          </CardContent>
        </Card>

        {/* Transfer Tokens */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Send className="w-5 h-5" />
              Transfer Tokens
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Recipient Address</label>
              <Input placeholder="0x..." data-testid="input-recipient" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Amount</label>
              <div className="flex gap-2">
                <Input
                  type="number"
                  placeholder="Enter amount"
                  value={transferAmount}
                  onChange={(e) => setTransferAmount(e.target.value)}
                  data-testid="input-transfer-amount"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setTransferAmount(formatTokenAmount(meatData.balance, 18, 2))}
                  data-testid="button-transfer-max"
                >
                  Max
                </Button>
              </div>
            </div>
            <Button className="w-full" onClick={handleTransfer} disabled={!transferAmount} data-testid="button-transfer-submit">
              <Send className="w-4 h-4 mr-2" />
              Send Tokens
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
