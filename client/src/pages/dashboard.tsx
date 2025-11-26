import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { getMockMeatBalance, getMockNFTs, getMockLiquidityPools, getMockFarmingPositions, formatTokenAmount } from "@/lib/web3-utils";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, TrendingDown } from "lucide-react";

const CHART_COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))"];

export default function Dashboard() {
  const meatData = getMockMeatBalance();
  const nfts = getMockNFTs();
  const pools = getMockLiquidityPools();
  const farms = getMockFarmingPositions();

  const totalNFTFloorValue = nfts.reduce((sum, nft) => sum + parseFloat(nft.floorValue), 0);
  const totalTaxCollected = pools.reduce((sum, pool) => sum + parseFloat(pool.taxCollected), 0);
  const totalStaked = farms.reduce((sum, farm) => sum + parseFloat(farm.stakedAmount), 0);

  const volumeData = [
    { time: "00:00", volume: 2400 },
    { time: "04:00", volume: 3200 },
    { time: "08:00", volume: 2800 },
    { time: "12:00", volume: 3900 },
    { time: "16:00", volume: 4300 },
    { time: "20:00", volume: 3800 },
  ];

  const distributionData = [
    { name: "Liquidity", value: 40 },
    { name: "Staking", value: 35 },
    { name: "Team", value: 15 },
    { name: "Community", value: 10 },
  ];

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

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Volume Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">24h Volume</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={volumeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" style={{ fontSize: "12px" }} />
                  <YAxis stroke="hsl(var(--muted-foreground))" style={{ fontSize: "12px" }} />
                  <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }} />
                  <Bar dataKey="volume" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Token Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Token Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={distributionData} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name} ${value}%`} outerRadius={80} fill="#8884d8" dataKey="value">
                    {distributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Active Positions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* NFT Floor Value */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">NFT Floor Value</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {nfts.slice(0, 3).map((nft) => (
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
        </div>
      </div>
    </div>
  );
}
