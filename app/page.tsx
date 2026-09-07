import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 px-6 py-12">
      <div className="mx-auto max-w-7xl">
        
        <h1 className="mb-8 text-3xl font-bold">
          Our Products
        </h1>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

          {/* Card 1 */}
          <Card className="transition-shadow hover:shadow-lg">
            <CardHeader>
              <CardTitle>Ceylon Cinnamon</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-sm text-zinc-600">
                Premium quality Ceylon cinnamon sourced from Sri Lanka.
              </p>

              <p className="mt-4 text-xl font-bold">
                $15.00
              </p>
            </CardContent>
          </Card>

          {/* Card 2 */}
          <Card className="transition-shadow hover:shadow-lg">
            <CardHeader>
              <CardTitle>Black Pepper</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-sm text-zinc-600">
                Fresh and aromatic Sri Lankan black pepper.
              </p>

              <p className="mt-4 text-xl font-bold">
                $12.00
              </p>
            </CardContent>
          </Card>

          {/* Card 3 */}
          <Card className="transition-shadow hover:shadow-lg">
            <CardHeader>
              <CardTitle>Turmeric</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-sm text-zinc-600">
                Natural premium turmeric powder with rich flavor.
              </p>

              <p className="mt-4 text-xl font-bold">
                $10.00
              </p>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}