import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { getMockMeatBalance, getMockNFTs, getMockLiquidityPools, getMockFarmingPositions, formatTokenAmount } from "@/lib/web3-utils";
import { TrendingUp } from "lucide-react";

export default function Dashboard() {
  const meatData = getMockMeatBalance();
  const nfts = getMockNFTs();
  const pools = getMockLiquidityPools();
  const farms = getMockFarmingPositions();

  const totalNFTFloorValue = nfts.reduce((sum, nft) => sum + parseFloat(nft.floorValue), 0);
  const totalTaxCollected = pools.reduce((sum, pool) => sum + parseFloat(pool.taxCollected), 0);
  const totalStaked = farms.reduce((sum, farm) => sum + parseFloat(farm.stakedAmount), 0);

  return (
    <div className="flex-1 overflow-auto p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-2">Real-time metrics and analytics for $MEAT token</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">MEAT Balance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono">{formatTokenAmount(meatData.balance, 18, 0)}</div>
              <p className="text-xs text-muted-foreground mt-2">≈ ${(parseFloat(meatData.balance) / 1e18 * 0.15).toFixed(2)}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">NFTs Owned</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{nfts.length}</div>
              <p className="text-xs text-muted-foreground mt-2">of 21,000 cap</p>
              <Progress value={(nfts.length / 21000) * 100} className="mt-2 h-1" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Staked</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono">{formatTokenAmount(totalStaked.toString(), 18, 0)}</div>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-xs text-green-600">+12.5% APY</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Tax Collected</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono">{formatTokenAmount(totalTaxCollected.toString(), 18, 0)}</div>
              <p className="text-xs text-muted-foreground mt-2">to liquidity pools</p>
            </CardContent>
          </Card>
        </div>

        {/* NFT Floor Value */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">NFT Floor Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {nfts.map((nft) => (
                <div key={nft.tokenId} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div>
                    <div className="font-semibold">NFT #{nft.tokenId}</div>
                    <div className="text-sm text-muted-foreground font-mono">{formatTokenAmount(nft.meatMinted, 18, 0)} MEAT</div>
                  </div>
                  <Badge variant="outline">${formatTokenAmount(nft.floorValue, 18, 2)}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Active Farms */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Active Farms</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {farms.map((farm) => (
                <div key={farm.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div>
                    <div className="font-semibold">{farm.apy}% APY</div>
                    <div className="text-sm text-muted-foreground font-mono">{formatTokenAmount(farm.stakedAmount, 18, 0)} staked</div>
                  </div>
                  <div className="text-right">
                    <div className="text-green-600 text-sm font-semibold">+{formatTokenAmount(farm.harvestedRewards, 18, 2)}</div>
                    <div className="text-xs text-muted-foreground">rewards</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Liquidity Pools */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Active Liquidity Pools</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pools.map((pool) => (
                <div key={pool.address} className="p-4 bg-muted rounded-lg">
                  <div className="font-semibold mb-2">{pool.token0}/{pool.token1}</div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                    <div>
                      <div className="text-xs text-muted-foreground">Reserve {pool.token0}</div>
                      <div className="font-mono text-xs">{formatTokenAmount(pool.reserve0, 18, 0)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Reserve {pool.token1}</div>
                      <div className="font-mono text-xs">{formatTokenAmount(pool.reserve1, 18, 2)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Liquidity</div>
                      <div className="font-mono text-xs text-green-600">{formatTokenAmount(pool.liquidity, 18, 2)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Tax Share</div>
                      <div className="font-mono text-xs">{formatTokenAmount(pool.taxCollected, 18, 0)}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
