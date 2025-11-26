import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Code2, FileText, GitBranch, CheckCircle } from "lucide-react";

export default function Documentation() {
  return (
    <div className="flex-1 overflow-auto p-6 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">Smart Contract Documentation</h1>
          <p className="text-muted-foreground mt-2">Complete reference for MEME EATER contracts</p>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="contracts">Contracts</TabsTrigger>
            <TabsTrigger value="deployment">Deployment</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4 mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  MEME EATER Token System
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Key Features</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>ERC-20 Token with 21M max supply</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Automatic NFT minting (21K cap) on MEAT minting</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>2% transaction tax with auto-liquidity</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Burnable, Upgradeable (UUPS), Transferable</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Cross-chain bridge support (LayerZero, Axelar, Wormhole)</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Tokenomics</h3>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="p-2 bg-muted rounded">
                      <div className="text-xs text-muted-foreground">Max Supply</div>
                      <div className="font-mono font-semibold">21,000,000 MEAT</div>
                    </div>
                    <div className="p-2 bg-muted rounded">
                      <div className="text-xs text-muted-foreground">Tax Rate</div>
                      <div className="font-mono font-semibold">2%</div>
                    </div>
                    <div className="p-2 bg-muted rounded">
                      <div className="text-xs text-muted-foreground">NFT Cap</div>
                      <div className="font-mono font-semibold">21,000 EATER</div>
                    </div>
                    <div className="p-2 bg-muted rounded">
                      <div className="text-xs text-muted-foreground">Mint Ratio</div>
                      <div className="font-mono font-semibold">1:1000</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Contracts Tab */}
          <TabsContent value="contracts" className="space-y-4 mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code2 className="w-5 h-5" />
                  Smart Contracts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  {
                    name: "MemeEater (ERC-20)",
                    desc: "Main token contract",
                    features: ["Upgradeable", "Burnable", "Permit", "Tax Collection"],
                  },
                  {
                    name: "EaterNFT (ERC-721)",
                    desc: "NFT contract for MEAT holders",
                    features: ["Auto-mint on token mint", "Floor value tracking", "Staking support"],
                  },
                  {
                    name: "LiquidityManager",
                    desc: "Auto-liquidity & pool management",
                    features: ["Tax collection", "DEX integration", "Liquidity locking"],
                  },
                  {
                    name: "MemeWrapper",
                    desc: "Wrap ERC-20 meme tokens",
                    features: ["Deposit any token", "NFT backing", "Floor value calc"],
                  },
                  {
                    name: "CrossChainBridge",
                    desc: "Multi-chain liquidity",
                    features: ["LayerZero adapter", "Axelar adapter", "Wormhole ready"],
                  },
                  {
                    name: "FarmingRewards",
                    desc: "Staking & rewards",
                    features: ["APY calculations", "Auto-compound", "NFT rewards"],
                  },
                ].map((contract) => (
                  <div key={contract.name}>
                    <div className="font-semibold text-sm mb-1">{contract.name}</div>
                    <div className="text-sm text-muted-foreground mb-2">{contract.desc}</div>
                    <div className="flex flex-wrap gap-1">
                      {contract.features.map((feature) => (
                        <Badge key={feature} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Deployment Tab */}
          <TabsContent value="deployment" className="space-y-4 mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GitBranch className="w-5 h-5" />
                  Deployment Guide
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-muted p-4 rounded-lg font-mono text-sm">
                  <div className="text-muted-foreground mb-2"># Deploy with Hardhat</div>
                  <div>npx hardhat deploy --network ethereum</div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Deployment Steps:</h4>
                  <ol className="space-y-2 text-sm list-decimal list-inside">
                    <li>Deploy MemeEater proxy contract</li>
                    <li>Deploy EaterNFT contract</li>
                    <li>Deploy LiquidityManager</li>
                    <li>Set roles and permissions</li>
                    <li>Initialize proxy with parameters</li>
                    <li>Verify on block explorer</li>
                    <li>Setup cross-chain adapters</li>
                  </ol>
                </div>

                <div className="bg-blue-500/10 border border-blue-500/30 p-3 rounded text-sm">
                  <span className="font-semibold">Network: </span>Ethereum Mainnet
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security" className="space-y-4 mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Security Best Practices</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-sm mb-2">✓ Implemented</h4>
                  <ul className="space-y-1 text-sm">
                    <li className="flex gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                      Reentrancy guards on all external calls
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                      OpenZeppelin security contracts
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                      Access control with role-based permissions
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                      Pausable emergency mechanism
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-sm mb-2">⚠ Recommended</h4>
                  <ul className="space-y-1 text-sm text-amber-700">
                    <li>• Formal security audit by leading firm</li>
                    <li>• Bug bounty program</li>
                    <li>• Staged rollout to testnet first</li>
                    <li>• Multi-sig governance implementation</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
