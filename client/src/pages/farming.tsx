import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { getMockFarmingPositions, formatTokenAmount } from "@/lib/web3-utils";
import { Zap, Gift, TrendingUp } from "lucide-react";

export default function FarmingDashboard() {
  const farms = getMockFarmingPositions();
  const totalStaked = farms.reduce((sum, farm) => sum + parseFloat(farm.stakedAmount), 0);
  const totalRewards = farms.reduce((sum, farm) => sum + parseFloat(farm.harvestedRewards), 0);

  return (
    <div className="flex-1 overflow-auto p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">Farming Dashboard</h1>
          <p className="text-muted-foreground mt-2">Stake NFTs and MEAT tokens to earn rewards</p>
        </div>

        {/* Farming Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Total Staked</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono">{formatTokenAmount(totalStaked.toString(), 18, 0)}</div>
              <p className="text-xs text-muted-foreground mt-1">MEAT tokens</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Total Rewards</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600 font-mono">{formatTokenAmount(totalRewards.toString(), 18, 0)}</div>
              <p className="text-xs text-muted-foreground mt-1">earned</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Active Pools</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{farms.length}</div>
              <p className="text-xs text-muted-foreground mt-1">earning rewards</p>
            </CardContent>
          </Card>
        </div>

        {/* Farming Positions */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Your Positions</h2>
          {farms.map((farm) => (
            <Card key={farm.id}>
              <CardContent className="pt-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <Zap className="w-5 h-5 text-yellow-500" />
                      <div className="font-semibold text-lg">Farm {farm.id.split("-")[1]}</div>
                      <Badge className="gap-1">
                        <TrendingUp className="w-3 h-3" />
                        {farm.apy}% APY
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      Started {new Date(farm.depositTime).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <div className="text-xs text-muted-foreground">Staked</div>
                    <div className="font-mono font-semibold">{formatTokenAmount(farm.stakedAmount, 18, 0)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Harvestable</div>
                    <div className="font-mono font-semibold text-green-600">{formatTokenAmount(farm.harvestedRewards, 18, 2)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Pending</div>
                    <div className="font-mono font-semibold">{(parseFloat(farm.stakedAmount) * 0.001).toFixed(0)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Duration</div>
                    <div className="font-semibold">∞ Lock</div>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-semibold mb-2">Lock Status</div>
                  <Progress value={100} className="h-2" />
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1 gap-1" data-testid={`button-harvest-${farm.id}`}>
                    <Gift className="w-4 h-4" />
                    Harvest Rewards
                  </Button>
                  <Button variant="outline" className="flex-1" data-testid={`button-manage-${farm.id}`}>
                    Manage
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Create New Farm */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Create New Farm
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Button className="w-full" data-testid="button-create-farm">
              Stake New Position
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
