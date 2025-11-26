import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { getMockLiquidityPools, formatTokenAmount } from "@/lib/web3-utils";
import { Plus, Lock, TrendingUp } from "lucide-react";

export default function LiquidityPools() {
  const pools = getMockLiquidityPools();
  const totalTax = pools.reduce((sum, pool) => sum + parseFloat(pool.taxCollected), 0);

  return (
    <div className="flex-1 overflow-auto p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">Liquidity Pools</h1>
          <p className="text-muted-foreground mt-2">Manage MEAT liquidity pairs and tax collection</p>
        </div>

        {/* Tax Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Total Tax Collected</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono">{formatTokenAmount(totalTax.toString(), 18, 0)}</div>
              <p className="text-xs text-muted-foreground mt-1">2% on all transfers</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Active Pools</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pools.length}</div>
              <p className="text-xs text-muted-foreground mt-1">pairs available</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Auto-Liquidity Status</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge className="gap-1">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                Active
              </Badge>
            </CardContent>
          </Card>
        </div>

        {/* Pools */}
        <div className="space-y-4">
          {pools.map((pool, idx) => (
            <Card key={pool.address}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    {pool.token0}/{pool.token1}
                  </CardTitle>
                  <Badge variant="outline">{(Math.random() * 20 + 5).toFixed(1)}%</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Reserve {pool.token0}</div>
                    <div className="font-mono text-sm font-semibold">{formatTokenAmount(pool.reserve0, 18, 0)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Reserve {pool.token1}</div>
                    <div className="font-mono text-sm font-semibold">{formatTokenAmount(pool.reserve1, 18, 2)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Liquidity</div>
                    <div className="font-mono text-sm font-semibold text-green-600">{formatTokenAmount(pool.liquidity, 18, 2)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Tax Share</div>
                    <div className="font-mono text-sm font-semibold">{formatTokenAmount(pool.taxCollected, 18, 0)}</div>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-semibold mb-2">Liquidity Lock Progress</div>
                  <Progress value={65} className="h-2" />
                  <div className="text-xs text-muted-foreground mt-1">65% locked for 180 days</div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button className="flex-1 gap-1" data-testid={`button-add-liquidity-${idx}`}>
                    <Plus className="w-4 h-4" />
                    Add Liquidity
                  </Button>
                  <Button variant="outline" className="flex-1 gap-1" data-testid={`button-lock-liquidity-${idx}`}>
                    <Lock className="w-4 h-4" />
                    Lock Liquidity
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
