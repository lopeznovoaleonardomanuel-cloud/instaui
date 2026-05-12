import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function Page() {
  return (
    <div className="min-h-screen bg-background flex justify-center p-6">

      <div className="w-full max-w-md space-y-4">

        <Card className="p-4">
          <h1 className="text-xl font-semibold">
            
          </h1>

          <p className="text-sm text-muted-foreground mt-1">
            
          </p>

          <Button className="mt-4 w-full">
            Empezar
          </Button>
        </Card>

        <Card className="p-4 space-y-2">
          <h2 className="font-medium">Siguiente pasos</h2>

          <ul className="text-sm text-muted-foreground space-y-1">
          </ul>
        </Card>

      </div>
    </div>
  )
}