import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Zap, ArrowRight } from "lucide-react";

export default function MemeWrapper() {
  const [tokenAddress, setTokenAddress] = useState("");
  const [amount, setAmount] = useState("");

  return (
    <div className="flex-1 overflow-auto p-6 md:p-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">Meme Token Wrapper</h1>
          <p className="text-muted-foreground mt-2">Deposit any ERC-20 meme token and mint backed NFTs with instant floor value</p>
        </div>

        {/* How It Works */}
        <Card>
          <CardHeader>
            <CardTitle>How It Works</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {[
                { num: 1, title: "Deposit Token", desc: "Send any ERC-20 meme token to the wrapper" },
                { num: 2, title: "Mint NFT", desc: "Receive an ERC-721 NFT backed by your deposit" },
                { num: 3, title: "Instant Floor", desc: "Your NFT has an immediate floor value from the reserve" },
                { num: 4, title: "Earn Rewards", desc: "Stake NFT to farm rewards from the liquidity pool" },
              ].map((step) => (
                <div key={step.num} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <Badge className="h-8 w-8 flex items-center justify-center rounded-full">{step.num}</Badge>
                  </div>
                  <div>
                    <div className="font-semibold">{step.title}</div>
                    <div className="text-sm text-muted-foreground">{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Wrapper Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Wrap Your Meme Token
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">ERC-20 Token Address</label>
              <Input
                placeholder="0x..."
                value={tokenAddress}
                onChange={(e) => setTokenAddress(e.target.value)}
                data-testid="input-token-address"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Amount to Deposit</label>
              <Input
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                data-testid="input-wrap-amount"
              />
            </div>

            {/* Preview */}
            {amount && (
              <div className="p-4 bg-muted rounded-lg space-y-3">
                <div className="flex items-center justify-center gap-2 py-2">
                  <div className="text-sm font-semibold">{amount} Meme Token</div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground" />
                  <div className="text-sm font-semibold">1x EATER NFT</div>
                </div>
                <div className="border-t border-border pt-3">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Floor Value:</span>
                    <span className="font-semibold">{(parseFloat(amount) * 2.5).toFixed(2)} MEAT</span>
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Fee (1%):</span>
                    <span className="font-semibold">{(parseFloat(amount) * 0.01).toFixed(2)} tokens</span>
                  </div>
                  <div className="flex justify-between text-sm text-green-600 font-semibold pt-2 border-t border-border">
                    <span>You Receive:</span>
                    <span>{(parseFloat(amount) - parseFloat(amount) * 0.01).toFixed(2)} MEAT Floor</span>
                  </div>
                </div>
              </div>
            )}

            <Button
              className="w-full"
              disabled={!tokenAddress || !amount}
              data-testid="button-wrap-submit"
            >
              <Zap className="w-4 h-4 mr-2" />
              Wrap & Mint NFT
            </Button>
          </CardContent>
        </Card>

        {/* FAQ */}
        <Card>
          <CardHeader>
            <CardTitle>FAQ</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              {
                q: "Is there a slippage protection?",
                a: "Yes, minimum 0.5% slippage protection is enforced on all wraps."
              },
              {
                q: "Can I unwrap my token later?",
                a: "Yes, burn the NFT to retrieve your underlying tokens minus a small fee."
              },
              {
                q: "What tokens are supported?",
                a: "Any ERC-20 token is supported, including newer meme coins."
              },
            ].map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="font-semibold text-sm">{item.q}</div>
                <div className="text-sm text-muted-foreground">{item.a}</div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
