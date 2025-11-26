import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getMockNFTs, formatTokenAmount } from "@/lib/web3-utils";
import { Zap, Trash2 } from "lucide-react";

export default function NFTGallery() {
  const nfts = getMockNFTs();
  const totalFloorValue = nfts.reduce((sum, nft) => sum + parseFloat(nft.floorValue), 0);

  return (
    <div className="flex-1 overflow-auto p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">NFT Gallery</h1>
          <p className="text-muted-foreground mt-2">Your EATER NFT collection (21K cap)</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Total NFTs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{nfts.length}</div>
              <p className="text-xs text-muted-foreground mt-1">of 21,000 total supply</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Total Floor Value</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono">{formatTokenAmount(totalFloorValue.toString(), 0, 0)}</div>
              <p className="text-xs text-muted-foreground mt-1">MEAT value</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Mint Ratio</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1:1000</div>
              <p className="text-xs text-muted-foreground mt-1">per MEAT</p>
            </CardContent>
          </Card>
        </div>

        {/* NFT Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {nfts.map((nft) => (
            <Card key={nft.tokenId} className="overflow-hidden hover-elevate active-elevate-2">
              {/* NFT Image Placeholder */}
              <div className="w-full aspect-square bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary opacity-20">#{nft.tokenId}</div>
                </div>
              </div>

              <CardContent className="pt-4 space-y-4">
                <div>
                  <div className="text-sm text-muted-foreground">Token ID</div>
                  <div className="text-lg font-semibold font-mono">#{nft.tokenId}</div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <div className="text-xs text-muted-foreground">MEAT Minted</div>
                    <div className="font-mono text-sm font-semibold">{formatTokenAmount(nft.meatMinted, 18, 0)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Floor Value</div>
                    <div className="font-mono text-sm font-semibold text-green-600">{formatTokenAmount(nft.floorValue, 18, 2)}</div>
                  </div>
                </div>

                <div>
                  <div className="text-xs text-muted-foreground mb-1">Minted</div>
                  <div className="text-xs">{new Date(nft.timestamp).toLocaleDateString()}</div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button size="sm" className="flex-1 gap-1" variant="secondary" data-testid={`button-stake-nft-${nft.tokenId}`}>
                    <Zap className="w-3 h-3" />
                    Stake
                  </Button>
                  <Button size="sm" className="flex-1 gap-1" variant="outline" data-testid={`button-burn-nft-${nft.tokenId}`}>
                    <Trash2 className="w-3 h-3" />
                    Burn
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
